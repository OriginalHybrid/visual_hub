import type { Lesson } from "../../lib/types";

export const shortestDistanceToACharacter: Lesson = {
  question: 821,
  statement:
    "Given a string `s` and a character `c` that occurs at least once in `s`, return an integer array `answer` where `answer[i]` is the distance from index `i` to the closest occurrence of `c`. The distance between two indices is `abs(i - j)`.",
  example: {
    input: 's = "loveleetcode", c = "e"',
    output: "[3,2,1,0,1,0,0,1,2,2,1,0]",
    explanation:
      "The e's sit at indices 3, 5, 6 and 11 - index 0 is 3 away from the e at 3, index 8 is 2 away from the e at 6, and each e itself gets 0.",
  },
  tags: ["String", "Two Pointers", "Array"],
  approaches: [
    {
      id: "expand-outward",
      name: "Expand outward",
      tagline: "For each index, widen a ring until it touches an e.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for i in range(n):",
        "    dist = 0",
        "    while True:",
        "        if c at i-dist or i+dist: break",
        "        dist += 1",
        "    result.append(dist)",
        "return result",
      ],
      code: `def shortest_to_char(s, c):
    n = len(s)
    result = []
    for i in range(n):
        dist = 0
        while True:
            left, right = i - dist, i + dist
            if (left >= 0 and s[left] == c) or (right < n and s[right] == c):
                break
            dist += 1
        result.append(dist)
    return result`,
      steps: [
        {
          title: "i = 0, ring 0",
          body:
            "For each index we ask: how many steps until I stand on an `e`? Grow a ring - `dist = 0` checks `s[i]`, `dist = 1` checks `s[i-1]` and `s[i+1]`, and so on - and stop at the first hit.\n\nAt `i = 0` the first ring is just `s[0] = 'l'`. Not an `e`, so the ring must grow.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "dist", value: "0" }] },
          ],
        },
        {
          title: "Widen: dist = 1, 2",
          body:
            "One step out: the left side falls off the string, the right side is `s[1] = 'o'`. Two steps out: `s[2] = 'v'`.\n\nNeither is an `e`, so `dist` keeps growing. Each new ring re-checks neighbours the previous ring already passed.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "dist", value: "2" }] },
          ],
        },
        {
          title: "dist = 3 hits s[3]",
          body:
            "Three steps out is `s[3] = 'e'` - the first hit, therefore the nearest one. The distance is `3 - 0 = 3`.\n\nThis is why the method is correct: rings are checked in increasing distance, so the first `e` found is always the closest.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active", 3: "found" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 3, label: "dist 3", tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "Append 3, move i to 1",
          body:
            "`result.append(3)` and `i` becomes 1. The entire scan restarts for the next index - nothing is reused.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "result",
              values: [3],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "i = 1: dist = 2 reaches e",
          body:
            "At `i = 1`: ring 1 checks `s[0]` and `s[2]` (no `e`), ring 2 checks `s[3] = 'e'` → `3 - 1 = 2`.\n\nEvery index repeats the same widening from scratch, which is exactly the wasted work.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "active", 2: "visited", 3: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Every index answered",
          body:
            "Running the expansion for all 12 indexes gives `[3,2,1,0,1,0,0,1,2,2,1,0]`.\n\nAn index in the middle of a long `e`-free run can scan almost the whole string, so the worst case is O(n²) - correct, but wasteful.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 2, 1, 0, 1, 0, 0, 1, 2, 2, 1, 0],
              states: { 3: "found", 5: "found", 6: "found", 11: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[3,2,1,0,1,0,0,1,2,2,1,0]",
              sub: "O(n²) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "positions-binary-search",
      name: "Positions + binary search",
      tagline: "Collect where the e's live once, then binary-search the two neighbours of every index.",
      time: "O(n log k)",
      space: "O(k)",
      pseudocode: [
        "pos = sorted indices where s[i] == c",
        "result = []",
        "for i in range(n):",
        "    k = bisect_left(pos, i)   # first e at or after i",
        "    best = n",
        "    if k < len(pos): best = pos[k] - i",
        "    if k > 0: best = min(best, i - pos[k-1])",
        "    result.append(best)",
        "return result",
      ],
      code: `from bisect import bisect_left

def shortest_to_char(s, c):
    pos = [i for i, ch in enumerate(s) if ch == c]
    result = []
    for i in range(len(s)):
        k = bisect_left(pos, i)
        best = len(s)
        if k < len(pos):
            best = pos[k] - i
        if k > 0:
            best = min(best, i - pos[k - 1])
        result.append(best)
    return result`,
      steps: [
        {
          title: "Collect where the e's live",
          body:
            "The answer for index `i` only depends on the closest `e` on its left and the closest `e` on its right. So collect all positions of `e` once: `pos = [3, 5, 6, 11]`.\n\nFor any index we can now binary-search this sorted list instead of rescanning the string.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 3: "found", 5: "found", 6: "found", 11: "found" },
            },
            { kind: "array", label: "pos", values: [3, 5, 6, 11] },
            { kind: "vars", items: [{ name: "count", value: "4" }] },
          ],
        },
        {
          title: "i = 4: search splits pos at k = 1",
          body:
            "`bisect_left(pos, 4)` returns the first index whose value is ≥ 4. `pos[0] = 3 < 4` but `pos[1] = 5 ≥ 4`, so `k = 1`.\n\nOne number gives both neighbours: `pos[k] = 5` is the closest `e` on the right, `pos[k-1] = 3` the closest on the left.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [3, 5, 6, 11],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "vars", items: [{ name: "i", value: "4" }] },
          ],
        },
        {
          title: "Compare both sides: 1 vs 1",
          body:
            "Compute the two distances: right `5 - 4 = 1`, left `4 - 3 = 1`. `best` starts at `n = 12`, is replaced by the right distance, then takes the `min` with the left one.\n\n`best = min(1, 1) = 1` for index 4.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [3, 5, 6, 11],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            { kind: "calc", label: "right", left: "5", op: "−", right: "4", result: "1" },
            { kind: "calc", label: "left", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 8: k = 3, best = 2",
          body:
            "`bisect_left(pos, 8) = 3` → right neighbour `11 - 8 = 3`, left neighbour `8 - 6 = 2`.\n\n`min(3, 2) = 2`, the true shortest distance for index 8.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [3, 5, 6, 11],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "k", index: 3 }],
            },
            { kind: "calc", label: "right", left: "11", op: "−", right: "8", result: "3" },
            { kind: "calc", label: "left", left: "8", op: "−", right: "6", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 0: no left neighbour",
          body:
            "At the very start `bisect_left(pos, 0) = 0`: there is no `e` before index 0, so the `if k > 0` branch is skipped. Only the right distance counts: `3 - 0 = 3`.\n\nThese two `if`s are exactly what guards the edges.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "pos",
              values: [3, 5, 6, 11],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return the filled array",
          body:
            "Doing this for every index gives `[3,2,1,0,1,0,0,1,2,2,1,0]`.\n\nEach index pays one binary search `O(log k)`, so the total is `O(n log k)` - much better than rescanning, and it never looks at a character twice.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 2, 1, 0, 1, 0, 0, 1, 2, 2, 1, 0],
              states: { 3: "found", 5: "found", 6: "found", 11: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[3,2,1,0,1,0,0,1,2,2,1,0]",
              sub: "O(n log k) time · O(k) space",
            },
          ],
        },
      ],
    },
    {
      id: "two-passes",
      name: "Two passes",
      tagline: "Sweep left for the nearest e on the left, sweep right for the nearest on the right, keep the min.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = [0] * n",
        "prev = -n",
        "for i in range(n):",
        "    if s[i] == c: prev = i",
        "    result[i] = i - prev",
        "prev = 2 * n",
        "for i in range(n - 1, -1, -1):",
        "    if s[i] == c: prev = i",
        "    result[i] = min(result[i], prev - i)",
        "return result",
      ],
      code: `def shortest_to_char(s, c):
    n = len(s)
    result = [0] * n
    prev = -n
    for i in range(n):
        if s[i] == c:
            prev = i
        result[i] = i - prev
    prev = 2 * n
    for i in range(n - 1, -1, -1):
        if s[i] == c:
            prev = i
        result[i] = min(result[i], prev - i)
    return result`,
      steps: [
        {
          title: "Two sweeps, one running prev",
          body:
            "Do the whole job with two linear passes. `prev` remembers the last `e` seen while walking:\n\n- left→right: `i - prev` = distance to the nearest `e` on the **left**\n- right→left: `prev - i` = distance to the nearest `e` on the **right**\n\nThe minimum of the two is the true answer. `prev` starts at `-n`, a virtual `e` far to the left.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
            },
            { kind: "vars", items: [{ name: "prev", value: "-12" }, { name: "n", value: "12" }] },
          ],
        },
        {
          title: "Forward: i = 4 → 4 − 3 = 1",
          body:
            "Walking right, at `i = 3` we met an `e`, so `prev = 3`. One step later, `i = 4`: the only `e` we know about is at 3, giving `4 - 3 = 1`.\n\nThat goes into `result[4]` without ever looking at the right side - yet.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 3: "found", 4: "active" },
              pointers: [{ name: "prev", index: 3 }, { name: "i", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "result[4]", value: "1" }] },
          ],
        },
        {
          title: "Forward: i = 10 → 10 − 6 = 4",
          body:
            "The last `e` before index 10 is at 6, so the forward pass writes `10 - 6 = 4`.\n\nBut there is an `e` at 11 - one step away - and the forward pass cannot see it yet. This is exactly the error the second pass repairs.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 6: "found", 10: "active", 11: "muted" },
              pointers: [{ name: "prev", index: 6 }, { name: "i", index: 10, tone: "mint" }],
            },
            { kind: "calc", left: "10", op: "−", right: "6", result: "4" },
            { kind: "vars", items: [{ name: "result[10]", value: "4" }] },
          ],
        },
        {
          title: "Backward: i = 10 meets e at 11",
          body:
            "Reset `prev = 2n = 24` and walk left. At `i = 11` we hit an `e` → `prev = 11`. Then at `i = 10`: right distance `11 - 10 = 1`.\n\nTake the minimum with what the forward pass stored: `min(4, 1) = 1`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 6: "visited", 10: "active", 11: "found" },
              pointers: [{ name: "i", index: 10 }, { name: "prev", index: 11, tone: "mint" }],
            },
            { kind: "calc", left: "11", op: "−", right: "10", result: "1" },
            { kind: "vars", items: [{ name: "result[10]", value: "min(4, 1) = 1", state: "found" }] },
          ],
        },
        {
          title: "Backward: i = 2 fixed by e at 3",
          body:
            "The forward pass left `result[2] = 14` (measured from the virtual `e` at `-12`). Walking back, the first `e` to the right is at 3, so `3 - 2 = 1` and `min(14, 1) = 1`.\n\nEvery index whose real nearest `e` was on the right gets repaired this way.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 2: "active", 3: "found" },
              pointers: [{ name: "i", index: 2 }, { name: "prev", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "result[2]", value: "min(14, 1) = 1", state: "found" }] },
          ],
        },
        {
          title: "Return the answer",
          body:
            "Both passes touch every index once: O(n) time and O(1) extra space beyond the output array.\n\nFinal result: `[3,2,1,0,1,0,0,1,2,2,1,0]`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 2, 1, 0, 1, 0, 0, 1, 2, 2, 1, 0],
              states: { 3: "found", 5: "found", 6: "found", 11: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[3,2,1,0,1,0,0,1,2,2,1,0]",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
