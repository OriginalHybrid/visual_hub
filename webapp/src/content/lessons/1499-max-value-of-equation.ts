import type { Lesson } from "../../lib/types";

export const maxValueOfEquation: Lesson = {
  question: 1499,
  statement:
    "You are given `points`, sorted by x, where `points[i] = [xi, yi]`, and an integer `k`. Return the maximum value of `yi + yj + |xi - xj|` over all pairs `i < j` with `|xi - xj| <= k`. At least one valid pair is guaranteed.",
  example: {
    input: "points = [[1,3],[2,0],[5,10],[6,-10]], k = 1",
    output: "4",
    explanation:
      "The pair (1, 3), (2, 0) gives 3 + 0 + |1 - 2| = 4. The pair (5, 10), (6, -10) gives 10 + (-10) + |5 - 6| = 1. The maximum is 4.",
  },
  tags: ["Array", "Queue", "Sliding Window", "Heap (Priority Queue)", "Monotonic Queue"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every pair of points and keep the best value.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = -infinity",
        "for i from 0 to n-1:",
        "    for j from i+1 to n-1:",
        "        dx = x[j] - x[i]        # x is sorted, so |xi - xj| = dx",
        "        if dx > k: break       # every later j is even farther",
        "        value = y[i] + y[j] + dx",
        "        best = max(best, value)",
        "return best",
      ],
      code: `def find_max_value(points, k):
    best = float("-inf")
    for i in range(len(points)):
        for j in range(i + 1, len(points)):
            dx = points[j][0] - points[i][0]
            if dx > k:
                break
            value = points[i][1] + points[j][1] + dx
            best = max(best, value)
    return best`,
      steps: [
        {
          title: "Every pair is a candidate",
          body:
            "`points` is sorted by x, so for `i < j` the gap `xj - xi` already equals `|xi - xj|`. No absolute value is needed.\n\nThe brute-force plan: try every pair, skip it when the gap exceeds `k`, and keep the largest `yi + yj + dx`.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              caption: "each row is one point: [x, y]",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "best", value: "−∞" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 1: dx = 1",
          body:
            "First pair: `points[0] = [1, 3]` and `points[1] = [2, 0]`. The gap is `dx = 2 - 1 = 1`.\n\nCompute it before deciding anything - `k` is the next comparison.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "compare" },
              caption: "row 0 = i, row 1 = j",
            },
            { kind: "calc", label: "dx = x[j] − x[i]", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Gap is fine → value = 4",
          body:
            "`dx = 1` is not greater than `k = 1`, so the pair survives. Plug it into the equation: `y0 + y1 + dx = 3 + 0 + 1 = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "value = y[i] + y[j] + dx", left: "3 + 0", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "best = max(−∞, 4) = 4",
          body:
            "The first real value becomes the champion: `best = 4`.\n\nNow the inner loop continues with `j = 2`, but the x-gap decides whether that pair is even worth computing.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 2: dx = 4 → break",
          body:
            "`dx = 5 - 1 = 4`, which is greater than `k = 1`. Because x only grows, every later `j` is even farther - so we `break` out of the inner loop instead of checking `j = 3`.\n\nNo value is computed for this pair.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "active", "0,1": "active", "2,0": "compare", "2,1": "compare", "3,0": "muted", "3,1": "muted" },
              caption: "j = 3 is skipped by the break",
            },
            {
              kind: "calc",
              label: "dx = x[j] − x[i]",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > k = 1 → break",
            },
          ],
        },
        {
          title: "i = 1, j = 2: dx = 3 → break",
          body:
            "Move `i` to 1. The next pair is `points[1] = [2, 0]` and `points[2] = [5, 10]`: `dx = 5 - 2 = 3 > 1`, so break again. `j = 3` is skipped too.\n\n`best` is still 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "active", "1,1": "active", "2,0": "compare", "2,1": "compare", "3,0": "muted", "3,1": "muted" },
            },
            {
              kind: "calc",
              label: "dx = x[j] − x[i]",
              left: "5",
              op: "−",
              right: "2",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > k = 1 → break",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 2, j = 3: dx = 1",
          body:
            "The last possible pair is `[5, 10]` and `[6, -10]`: `dx = 6 - 5 = 1`.\n\nIt passes the gap check, so its value is computed next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "out", "1,1": "out", "2,0": "active", "2,1": "active", "3,0": "compare", "3,1": "compare" },
            },
            { kind: "calc", label: "dx = x[j] − x[i]", left: "6", op: "−", right: "5", result: "1" },
          ],
        },
        {
          title: "value = 10 + (−10) + 1 = 1",
          body:
            "`10 + (-10) + 1 = 1`. Much smaller than 4 - but it is still a valid candidate, so it must be compared.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "2,0": "active", "2,1": "active", "3,0": "compare", "3,1": "compare" },
            },
            { kind: "calc", label: "value = y[i] + y[j] + dx", left: "10 + (−10)", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "best stays 4",
          body:
            "`max(4, 1) = 4`. The last pair does not beat the champion.\n\nThere are no more pairs, so the loops end.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "1", state: "muted" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every pair was examined - or skipped for being too far apart - so `best = 4` is the maximum value of the equation.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "best over all pairs with |xi − xj| ≤ k" }],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap + lazy eviction",
      tagline: "Remember every earlier (y − x); pop the stale ones only when they reach the top.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "heap = empty min-heap of (x - y, x)",
        "best = -infinity",
        "for each (x, y) in points:",
        "    while heap top has x_old < x - k:",
        "        pop it                # too far left to pair with x or later",
        "    if heap is not empty:",
        "        best = max(best, y + x - (x_old - y_old))",
        "    push (x - y, x)",
        "return best",
      ],
      code: `import heapq

def find_max_value(points, k):
    heap = []                  # (x - y, x); smallest x - y on top
    best = float("-inf")
    for x, y in points:
        while heap and heap[0][1] < x - k:
            heapq.heappop(heap)
        if heap:
            best = max(best, y + x - heap[0][0])
        heapq.heappush(heap, (x - y, x))
    return best`,
      steps: [
        {
          title: "Rewrite the equation",
          body:
            "For `i < j`: `yi + yj + |xi - xj| = (yi - xi) + (yj + xj)` because `xj > xi`.\n\nSo for each new point `j` we only need the **largest** `yi - xi` among earlier points with `xi >= xj - k`. A min-heap of `(xi - yi, xi)` exposes that maximum at its top, and expired entries are removed lazily.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              caption: "each row is one point: [x, y]",
            },
            { kind: "hash", label: "heap (index 0 = top)", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "best", value: "−∞" }] },
          ],
        },
        {
          title: "First point: heap is empty",
          body:
            "At `(x, y) = (1, 3)` there is nothing to pair with: the while loop and `if heap` both do nothing.\n\nPush `(x - y, x) = (1 - 3, 1) = (-2, 1)`. The smallest `x - y` sits on top - that is the largest `y - x`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "hash", label: "heap (index 0 = top)", entries: [{ key: "−2", value: "x = 1", state: "new" }] },
            { kind: "vars", items: [{ name: "pushed", value: "(x − y, x) = (−2, 1)" }] },
          ],
        },
        {
          title: "x = 2: check the window",
          body:
            "The window for `x = 2` is `[x - k, x] = [1, 2]`. The heap top has `x = 1`, and `1 < 1` is false - so the entry is still usable and nothing is popped.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "hash", label: "heap (index 0 = top)", entries: [{ key: "−2", value: "x = 1", state: "active" }] },
            { kind: "vars", items: [{ name: "window", value: "[1, 2]" }] },
          ],
        },
        {
          title: "Candidate: 0 + 2 − (−2) = 4",
          body:
            "Now the payoff: `y + x - (x_top - y_top) = 0 + 2 - (-2) = 4`.\n\nThat is exactly `(y_top - x_top) + y + x` for the best valid pair. `best` becomes 4.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "hash", label: "heap (index 0 = top)", entries: [{ key: "−2", value: "x = 1", state: "found" }] },
            { kind: "calc", label: "y + x", left: "0", op: "+", right: "2", result: "2" },
            { kind: "calc", label: "candidate = (y + x) − (x_top − y_top)", left: "2", op: "−", right: "(−2)", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Push (2, 2)",
          body:
            "The current point is also a candidate for later points: `(x - y, x) = (2 - 0, 2) = (2, 2)`.\n\nThe heap now holds two entries; `(-2, 1)` is still on top.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            {
              kind: "hash",
              label: "heap (index 0 = top)",
              entries: [
                { key: "−2", value: "x = 1", state: "active" },
                { key: "2", value: "x = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 5: pop both stale entries",
          body:
            "The window is `[4, 5]`. Top `x = 1 < 4` → pop; new top `x = 2 < 4` → pop. Both points are too far left to ever pair with `x = 5` or anything later, so they are gone for good.\n\nThe heap is now empty.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "out", "1,1": "out", "2,0": "active", "2,1": "active" },
            },
            {
              kind: "hash",
              label: "heap (index 0 = top)",
              entries: [
                { key: "−2", value: "x = 1", state: "muted" },
                { key: "2", value: "x = 2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "popped", value: "x = 1, x = 2" }] },
          ],
        },
        {
          title: "x = 5: no candidate, push (−5, 5)",
          body:
            "With an empty heap, `if heap` is false - no pair for this point. Push `(5 - 10, 5) = (-5, 5)`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "2,0": "active", "2,1": "active" },
            },
            { kind: "hash", label: "heap (index 0 = top)", entries: [{ key: "−5", value: "x = 5", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "x = 6: check the window",
          body:
            "Window `[5, 6]`: the top has `x = 5`, and `5 < 5` is false → keep it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "2,0": "active", "2,1": "active", "3,0": "compare", "3,1": "compare" },
            },
            { kind: "hash", label: "heap (index 0 = top)", entries: [{ key: "−5", value: "x = 5", state: "active" }] },
            { kind: "vars", items: [{ name: "window", value: "[5, 6]" }] },
          ],
        },
        {
          title: "Candidate: −10 + 6 − (−5) = 1",
          body:
            "`y + x = -10 + 6 = -4`, then `-4 - (-5) = 1`.\n\n`max(4, 1) = 4`, so `best` does not change.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "2,0": "active", "2,1": "active", "3,0": "compare", "3,1": "compare" },
            },
            { kind: "calc", label: "y + x", left: "−10", op: "+", right: "6", result: "−4" },
            { kind: "calc", label: "candidate = (y + x) − (x_top − y_top)", left: "−4", op: "−", right: "(−5)", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Push (16, 6)",
          body:
            "`(x - y, x) = (6 - (-10), 6) = (16, 6)` joins the heap for completeness - no later point exists in this example.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "heap (index 0 = top)",
              entries: [
                { key: "−5", value: "x = 5" },
                { key: "16", value: "x = 6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "Each point is pushed once and popped at most once, so the heap work is O(n log n) in total.\n\n`best = 4` is the answer.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "monotonic-deque",
      name: "Monotonic deque",
      tagline: "Keep candidates ordered by y − x: expire from the front, dominate from the back.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dq = empty deque of indices",
        "best = -infinity",
        "for i, (x, y) in enumerate(points):",
        "    while dq and x[dq.front] < x - k:",
        "        pop front             # left the window",
        "    if dq:",
        "        best = max(best, (y[dq.front] - x[dq.front]) + y + x)",
        "    while dq and (y[dq.back] - x[dq.back]) <= y - x:",
        "        pop back              # current point dominates it",
        "    push i",
        "return best",
      ],
      code: `from collections import deque

def find_max_value(points, k):
    dq = deque()               # indices; y - x strictly decreasing
    best = float("-inf")
    for i, (x, y) in enumerate(points):
        while dq and points[dq[0]][0] < x - k:
            dq.popleft()
        if dq:
            j = dq[0]
            best = max(best, points[j][1] - points[j][0] + y + x)
        while dq and points[dq[-1]][1] - points[dq[-1]][0] <= y - x:
            dq.pop()
        dq.append(i)
    return best`,
      steps: [
        {
          title: "Keep only useful candidates",
          body:
            "Same rewrite as the heap: for each `j` we need the maximum `yi - xi` with `xi >= xj - k`.\n\nA deque of indices ordered by **decreasing `y - x`** does it in O(1) per operation: the front is the best valid candidate and the back is the weakest. Expired indices leave the front, dominated ones leave the back.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              caption: "each row is one point: [x, y]",
            },
            { kind: "hash", label: "deque (front → back)", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "best", value: "−∞" }] },
          ],
        },
        {
          title: "i = 0: empty deque",
          body:
            "For `(1, 3)` there is no earlier point, so no candidate is formed.\n\nPush index 0: the deque holds one entry with `y - x = 3 - 1 = 2`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "hash", label: "deque (front → back)", entries: [{ key: "i = 0", value: "y − x = 2", state: "new" }] },
          ],
        },
        {
          title: "i = 1: front is in range",
          body:
            "Window for `x = 2` is `[1, 2]`; the front index 0 has `x = 1`, and `1 < 1` is false → keep it.\n\nCandidate: `(y_front - x_front) + y + x = (3 - 1) + 0 + 2 = 4`. `best = 4`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "hash", label: "deque (front → back)", entries: [{ key: "i = 0", value: "y − x = 2", state: "found" }] },
            { kind: "calc", label: "front value", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "candidate = (y − x) + (y + x)", left: "2", op: "+", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 1: nothing dominated",
          body:
            "Before pushing, drop from the back every index whose `y - x` is `<=` the current `-2`. The back value is `2`, and `2 <= -2` is false - nothing is dropped.\n\nPush index 1: deque = `[0, 1]` with values `2, -2` (front → back).",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            {
              kind: "hash",
              label: "deque (front → back)",
              entries: [
                { key: "i = 0", value: "y − x = 2" },
                { key: "i = 1", value: "y − x = −2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: both indices expire",
          body:
            "Window for `x = 5` is `[4, 5]`. Front `x = 1 < 4` → pop; next front `x = 2 < 4` → pop. The deque is empty, so no candidate can be formed from the left side.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "out", "1,1": "out", "2,0": "active", "2,1": "active" },
            },
            {
              kind: "hash",
              label: "deque (front → back)",
              entries: [
                { key: "i = 0", value: "y − x = 2", state: "muted" },
                { key: "i = 1", value: "y − x = −2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2: push (y − x = 5)",
          body:
            "With an empty deque there is no candidate for this point. Push index 2 with `y - x = 10 - 5 = 5`.\n\nDeque = `[2]`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "2,0": "active", "2,1": "active" },
            },
            { kind: "hash", label: "deque (front → back)", entries: [{ key: "i = 2", value: "y − x = 5", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 3: candidate 5 + (−4) = 1",
          body:
            "Window `[5, 6]`: front `x = 5`, `5 < 5` false → keep. Then `y + x = -10 + 6 = -4` and candidate = `5 + (-4) = 1`.\n\n`max(4, 1) = 4`, so `best` stays 4.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "2,0": "active", "2,1": "active", "3,0": "compare", "3,1": "compare" },
            },
            { kind: "hash", label: "deque (front → back)", entries: [{ key: "i = 2", value: "y − x = 5", state: "found" }] },
            { kind: "calc", label: "y + x", left: "−10", op: "+", right: "6", result: "−4" },
            { kind: "calc", label: "candidate = (y − x) + (y + x)", left: "5", op: "+", right: "(−4)", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 3: push at the back",
          body:
            "The back value is `5`, the current `y - x` is `-16`, and `5 <= -16` is false → nothing is popped. Push index 3.\n\nFinal deque = `[2, 3]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 3],
                [2, 0],
                [5, 10],
                [6, -10],
              ],
              states: { "3,0": "active", "3,1": "active" },
            },
            {
              kind: "hash",
              label: "deque (front → back)",
              entries: [
                { key: "i = 2", value: "y − x = 5" },
                { key: "i = 3", value: "y − x = −16", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every index is pushed once and popped at most once, so the whole scan is O(n).\n\n`best = 4` is the answer.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
