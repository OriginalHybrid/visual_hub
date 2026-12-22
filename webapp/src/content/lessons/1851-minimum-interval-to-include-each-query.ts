import type { Lesson } from "../../lib/types";

export const minimumIntervalToIncludeEachQuery: Lesson = {
  question: 1851,
  statement:
    "You are given `intervals`, where `intervals[i] = [left, right]` covers every integer from `left` to `right` inclusive, and an array `queries`. For each query return the **size** (`right - left + 1`) of the smallest interval that contains it, or `-1` if no interval does.",
  example: {
    input: "intervals = [[1,4],[2,4],[3,6],[4,4]], queries = [2,3,4,5]",
    output: "[3,3,1,4]",
    explanation:
      "2 and 3 are covered best by [2,4] (size 3), 4 by the single point [4,4] (size 1), and 5 only by [3,6] (size 4).",
  },
  tags: ["Array", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force per query",
      tagline: "For every query, scan every interval and keep the smallest one that covers it.",
      time: "O(n · m)",
      space: "O(1)",
      pseudocode: [
        "ans = []",
        "for q in queries:",
        "    best = inf",
        "    for left, right in intervals:",
        "        if left <= q <= right:",
        "            best = min(best, right - left + 1)",
        "    ans.append(-1 if best == inf else best)",
        "return ans",
      ],
      code: `def min_interval(intervals, queries):
    ans = []
    for q in queries:
        best = float("inf")
        for left, right in intervals:
            if left <= q <= right:
                best = min(best, right - left + 1)
        ans.append(-1 if best == float("inf") else best)
    return ans`,
      steps: [
        {
          title: "q = 2, best = ∞",
          body:
            "The literal version: for each query, inspect every interval and keep the smallest size that covers it.\n\nFirst query 2. `best` starts at ∞, so any covering interval can only improve it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: [2, 3, 4, 5],
              pointers: [{ name: "q", index: 0 }],
            },
            {
              kind: "matrix",
              label: "intervals",
              rows: [
                [1, 4],
                [2, 4],
                [3, 6],
                [4, 4],
              ],
              caption: "each row is [left, right]",
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "2" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "[1,4] covers 2 → best = 4",
          body:
            "Check `1 <= 2 <= 4`: yes. Size = `4 - 1 + 1 = 4`, smaller than ∞, so `best = 4`.\n\nThe row is highlighted as the interval currently being tested.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "intervals",
              rows: [
                [1, 4],
                [2, 4],
                [3, 6],
                [4, 4],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "calc",
              label: "size = right − left + 1",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdictText: "width 3 → size 3 + 1 = 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "[2,4] covers 2 → best = 3",
          body:
            "`2 <= 2 <= 4`: yes. Size = `4 - 2 + 1 = 3`, and `3 < 4`, so `best` drops to 3. The previous best row turns muted.\n\n[3,6] and [4,4] both start after 2, so they cannot contain it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "intervals",
              rows: [
                [1, 4],
                [2, 4],
                [3, 6],
                [4, 4],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active", "1,1": "active", "2,0": "out", "2,1": "out", "3,0": "out", "3,1": "out" },
            },
            {
              kind: "calc",
              label: "size = right − left + 1",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdictText: "width 2 → size 3 < 4 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "First answer: 3",
          body:
            "No interval covered 2 with a size below 3, so `ans.append(3)` → `ans = [3]`.\n\nThe outer loop moves on to the next query.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: [2, 3, 4, 5],
              states: { 0: "found" },
              pointers: [{ name: "q", index: 1 }],
            },
            { kind: "vars", items: [{ name: "ans", value: "[3]" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "q = 3: scan again → 3",
          body:
            "Reset `best = ∞` and scan all intervals for 3: [1,4] gives 4, [2,4] improves it to 3, [3,6] gives 4 without improving, [4,4] does not contain 3.\n\n`ans = [3, 3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "intervals",
              rows: [
                [1, 4],
                [2, 4],
                [3, 6],
                [4, 4],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "found", "1,1": "found", "2,0": "compare", "2,1": "compare", "3,0": "out", "3,1": "out" },
            },
            { kind: "vars", items: [{ name: "q", value: "3" }, { name: "ans", value: "[3, 3]" }] },
          ],
        },
        {
          title: "q = 4: [4,4] wins with 1",
          body:
            "For 4 the containment test succeeds on [1,4], [2,4] and [3,6] - sizes 4, 3, 4 - but [4,4] is a single point: size 1.\n\n`ans = [3, 3, 1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "intervals",
              rows: [
                [1, 4],
                [2, 4],
                [3, 6],
                [4, 4],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted", "2,0": "muted", "2,1": "muted", "3,0": "found", "3,1": "found" },
            },
            {
              kind: "calc",
              label: "size = right − left + 1",
              left: "4",
              op: "−",
              right: "4",
              result: "0",
              verdictText: "size 1 → new best",
            },
            { kind: "vars", items: [{ name: "ans", value: "[3, 3, 1]" }, { name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "q = 5: only [3,6] covers it",
          body:
            "Every other interval ends at 4 or earlier, so only [3,6] qualifies: `best = 4`.\n\n`ans = [3, 3, 1, 4]` - all queries answered.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "intervals",
              rows: [
                [1, 4],
                [2, 4],
                [3, 6],
                [4, 4],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "out", "1,1": "out", "2,0": "found", "2,1": "found", "3,0": "out", "3,1": "out" },
            },
            { kind: "vars", items: [{ name: "q", value: "5" }, { name: "ans", value: "[3, 3, 1, 4]" }] },
          ],
        },
        {
          title: "Return [3,3,1,4]",
          body:
            "Correct - but O(n · m): 4 intervals × 4 queries here, and up to 10^5 × 10^5 in the worst case. The next approaches stop rescanning every interval for every query.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why it does not scale",
            text: "100,000 intervals and 100,000 queries is 10 billion containment checks - far too many.",
          },
          visual: [{ kind: "answer", label: "return", value: "[3, 3, 1, 4]", sub: "O(n · m) time" }],
        },
      ],
    },
    {
      id: "offline-heap",
      name: "Offline sweep + min-heap",
      tagline: "Sort intervals and queries, push intervals as they become eligible, and read the smallest size off the heap top.",
      time: "O((n + m) log n)",
      space: "O(n + m)",
      pseudocode: [
        "intervals.sort()                       # by left endpoint",
        "order = indices of queries sorted by value",
        "heap, ans, j = [], [0] * len(queries), 0",
        "for i in order:",
        "    q = queries[i]",
        "    while j < len(intervals) and intervals[j][0] <= q:",
        "        push (size, right) of intervals[j]; j += 1",
        "    while heap and heap[0].right < q:",
        "        pop                             # interval ends before q",
        "    ans[i] = heap[0].size if heap else -1",
        "return ans",
      ],
      code: `import heapq

def min_interval(intervals, queries):
    intervals.sort()
    order = sorted(range(len(queries)), key=queries.__getitem__)
    heap, ans, j = [], [0] * len(queries), 0
    for i in order:
        q = queries[i]
        while j < len(intervals) and intervals[j][0] <= q:
            left, right = intervals[j]
            heapq.heappush(heap, (right - left + 1, right))
            j += 1
        while heap and heap[0][1] < q:
            heapq.heappop(heap)
        ans[i] = heap[0][0] if heap else -1
    return ans`,
      steps: [
        {
          title: "Sort intervals by left edge",
          body:
            "If queries are processed in increasing order, an interval becomes usable exactly once: as soon as `left <= q`. So sort the intervals by `left` and keep a pointer `j` at the first one not yet pushed.\n\nFor the example the order is already sorted: [1,4], [2,4], [3,6], [4,4].",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "intervals (sorted by left)",
              rows: [
                [1, 4],
                [2, 4],
                [3, 6],
                [4, 4],
              ],
            },
            { kind: "vars", items: [{ name: "j", value: "0" }] },
          ],
        },
        {
          title: "Queries in sorted order",
          body:
            "Answers must come back in the original query order, so sort *indices* instead of values: queries 2, 3, 4, 5 already are indices 0, 1, 2, 3.\n\n`order = [0, 1, 2, 3]` - we fill `ans[i]` while visiting queries from smallest to largest.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "queries", values: [2, 3, 4, 5] },
            { kind: "vars", items: [{ name: "order", value: "[0, 1, 2, 3]" }] },
          ],
        },
        {
          title: "q = 2: push both eligible intervals",
          body:
            "Both [1,4] and [2,4] have `left <= 2`, so push them as `(size, right)`: `(4, 4)` and `(3, 4)`. `j` advances to 2.\n\nThe heap orders by size, so `(3, 4)` sits on top.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "intervals",
              rows: [
                [1, 4],
                [2, 4],
                [3, 6],
                [4, 4],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited" },
            },
            {
              kind: "hash",
              label: "min-heap (smallest size on top)",
              entries: [
                { key: "[2,4]", value: "size 3 · right 4", state: "active" },
                { key: "[1,4]", value: "size 4 · right 4" },
              ],
            },
            { kind: "vars", items: [{ name: "j", value: "2" }] },
          ],
        },
        {
          title: "q = 2: nothing expired → 3",
          body:
            "Discard intervals ending before q: the top's right edge is 4 ≥ 2, so nothing is popped. The heap top is the smallest size among intervals covering 2 → `ans[0] = 3`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "min-heap",
              entries: [
                { key: "[2,4]", value: "size 3 · right 4", state: "found" },
                { key: "[1,4]", value: "size 4 · right 4" },
              ],
            },
            { kind: "array", label: "queries", values: [2, 3, 4, 5], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "ans", value: "[3, 0, 0, 0]" }] },
          ],
        },
        {
          title: "q = 3: top stays 3",
          body:
            "[3,6] has `left = 3 <= 3` → push `(4, 6)`, `j = 3`. Its size 4 does not beat the top `(3, 4)`, so `ans[1] = 3`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "min-heap",
              entries: [
                { key: "[2,4]", value: "size 3 · right 4", state: "found" },
                { key: "[1,4]", value: "size 4 · right 4" },
                { key: "[3,6]", value: "size 4 · right 6", state: "new" },
              ],
            },
            { kind: "array", label: "queries", values: [2, 3, 4, 5], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "ans", value: "[3, 3, 0, 0]" }, { name: "j", value: "3" }] },
          ],
        },
        {
          title: "q = 4: top is 1",
          body:
            "Push `(1, 4)` for [4,4]. Now the shortest covering interval is the point itself: `ans[2] = 1`.\n\n`j` reaches 4 - every interval is in the heap.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "min-heap",
              entries: [
                { key: "[4,4]", value: "size 1 · right 4", state: "found" },
                { key: "[2,4]", value: "size 3 · right 4" },
                { key: "[1,4]", value: "size 4 · right 4" },
                { key: "[3,6]", value: "size 4 · right 6" },
              ],
            },
            { kind: "array", label: "queries", values: [2, 3, 4, 5], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "ans", value: "[3, 3, 1, 0]" }] },
          ],
        },
        {
          title: "q = 5: pop the expired",
          body:
            "Before answering, drop intervals with `right < 5`: [4,4], [2,4] and [1,4] all end at 4. Three pops later only [3,6] remains.\n\nLazy deletion is safe: an interval that ended before q can never cover a later query either.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "min-heap after pops",
              entries: [{ key: "[3,6]", value: "size 4 · right 6", state: "active" }],
            },
            {
              kind: "matrix",
              label: "intervals",
              rows: [
                [1, 4],
                [2, 4],
                [3, 6],
                [4, 4],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "out", "1,1": "out", "2,0": "found", "2,1": "found", "3,0": "out", "3,1": "out" },
            },
            { kind: "vars", items: [{ name: "popped", value: "3" }] },
          ],
        },
        {
          title: "q = 5: answer 4",
          body:
            "The heap top `(4, 6)` covers 5 → `ans[3] = 4`, and `ans = [3, 3, 1, 4]` in the original query order.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "min-heap",
              entries: [{ key: "[3,6]", value: "size 4 · right 6", state: "found" }],
            },
            { kind: "array", label: "queries", values: [2, 3, 4, 5], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "vars", items: [{ name: "ans", value: "[3, 3, 1, 4]" }] },
          ],
        },
        {
          title: "Return [3,3,1,4]",
          body:
            "Each interval is pushed once and popped once, and each query is answered once: O((n + m) log n). The last approach removes the heap entirely.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "[3, 3, 1, 4]", sub: "O((n + m) log n) time" }],
        },
      ],
    },
    {
      id: "sort-paint-dsu",
      name: "Sort by size + paint with DSU",
      tagline: "Process intervals shortest first and paint each still-unanswered query point once, skipping painted points with a next-pointer DSU.",
      time: "O(n log n + m log m)",
      space: "O(n + m)",
      pseudocode: [
        "points = sorted(set(queries))",
        "nxt[i] = i                      # first unpainted index >= i",
        "for left, right in sorted(intervals, by size):",
        "    i = find(first index with points[i] >= left)",
        "    while i < len(points) and points[i] <= right:",
        "        ans[points[i]] = right - left + 1",
        "        nxt[i] = find(i + 1)     # paint, skip forever",
        "        i = find(i)",
        "return [ans.get(q, -1) for q in queries]",
      ],
      code: `from bisect import bisect_left

def min_interval(intervals, queries):
    points = sorted(set(queries))
    nxt = list(range(len(points) + 1))
    def find(i):
        while nxt[i] != i:
            nxt[i] = nxt[nxt[i]]
            i = nxt[i]
        return i
    ans = {}
    for left, right in sorted(intervals, key=lambda iv: iv[1] - iv[0]):
        i = find(bisect_left(points, left))
        while i < len(points) and points[i] <= right:
            ans[points[i]] = right - left + 1
            nxt[i] = find(i + 1)
            i = find(i)
    return [ans.get(q, -1) for q in queries]`,
      steps: [
        {
          title: "Sort the query points",
          body:
            "New idea: process intervals from **shortest to longest**. The first interval that covers a query is automatically its best answer - so each query only needs to be answered once.\n\nCollect the distinct query values as points: [2, 3, 4, 5]. `nxt[i]` starts as `i`: every point is still unpainted.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "points", values: [2, 3, 4, 5] },
            { kind: "array", label: "nxt", values: [0, 1, 2, 3, 4], indexLabels: [0, 1, 2, 3, 4], caption: "nxt[i] = first unpainted index >= i (4 = sentinel)" },
          ],
        },
        {
          title: "Intervals by size",
          body:
            "Sort the intervals by size (`right - left + 1`): [4,4] = 1, [2,4] = 3, [1,4] = 4, [3,6] = 4.\n\nProcess them in this order and paint every still-unpainted query inside.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "intervals sorted by size",
              rows: [
                [4, 4],
                [2, 4],
                [1, 4],
                [3, 6],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "size 1, 3, 4, 4",
            },
          ],
        },
        {
          title: "[4,4]: paint query 4 with 1",
          body:
            "`i = find(bisect_left(points, 4)) = find(2) = 2` → point 4. It lies in [4,4], so `ans[4] = 1` and `nxt[2]` is linked to 3 - point 4 is painted forever.\n\n`i = find(2) = 3` → point 5 > 4, stop.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "array", label: "points", values: [2, 3, 4, 5], states: { 2: "found" } },
            { kind: "array", label: "nxt", values: [0, 1, 3, 3, 4], indexLabels: [0, 1, 2, 3, 4] },
            { kind: "vars", items: [{ name: "ans", value: "4 → 1", state: "new" }] },
          ],
        },
        {
          title: "[2,4]: paint 2 and 3 with 3",
          body:
            "`find(bisect_left(points, 2)) = find(0) = 0` → point 2. Paint: `ans[2] = 3`, `nxt[0] = 1`. Then point 3: `ans[3] = 3`, `nxt[1] = find(2) = 3`.\n\nNext comes point 5 > 4, so this interval is done.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "array", label: "points", values: [2, 3, 4, 5], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "nxt", values: [1, 3, 3, 3, 4], indexLabels: [0, 1, 2, 3, 4] },
            { kind: "vars", items: [{ name: "ans", value: "2 → 3, 3 → 3", state: "new" }] },
          ],
        },
        {
          title: "[1,4]: everything painted",
          body:
            "`find(bisect_left(points, 1)) = find(0) = 3` → point 5, which is outside [1,4]. Nothing to paint - the DSU jumps over painted points in near-constant time.\n\n`nxt` is path-compressed to [3, 3, 3, 3, 4].",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "array", label: "points", values: [2, 3, 4, 5], states: { 0: "found", 1: "found", 2: "found", 3: "active" } },
            { kind: "array", label: "nxt", values: [3, 3, 3, 3, 4], indexLabels: [0, 1, 2, 3, 4], caption: "find(0) skips 1 and 2 in one hop" },
          ],
        },
        {
          title: "[3,6]: paint query 5 with 4",
          body:
            "`find(bisect_left(points, 3)) = find(1) = 3` → point 5 <= 6. Paint: `ans[5] = 4`, `nxt[3] = 4`.\n\nAll four points are painted.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            { kind: "array", label: "points", values: [2, 3, 4, 5], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "array", label: "nxt", values: [3, 3, 3, 4, 4], indexLabels: [0, 1, 2, 3, 4] },
            { kind: "vars", items: [{ name: "ans", value: "2→3, 3→3, 4→1, 5→4", state: "found" }] },
          ],
        },
        {
          title: "Return [3,3,1,4]",
          body:
            "Map each answer back to its query: [3, 3, 1, 4]. Sorting dominates - O(n log n + m log m) - and the painting itself is nearly linear, since every point is painted at most once.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "[3, 3, 1, 4]", sub: "O(n log n + m log m) time · O(n + m) space" }],
        },
      ],
    },
  ],
};
