import type { Lesson } from "../../lib/types";

export const brokenCalculator: Lesson = {
  question: 991,
  statement:
    "A broken calculator shows the integer `startValue` at the beginning. In one operation you can multiply the display by 2 or subtract 1 from it. Given two integers `startValue` and `target`, return the minimum number of operations needed to display `target`.",
  example: {
    input: "startValue = 2, target = 3",
    output: "2",
    explanation: "2 × 2 = 4, then 4 − 1 = 3 - two operations.",
  },
  tags: ["Math", "Greedy"],
  approaches: [
    {
      id: "bfs",
      name: "Breadth-first search",
      tagline: "Every display value is a node; explore them level by level so the first time we hit target is the minimum.",
      time: "O(max(start, target))",
      space: "O(max(start, target))",
      pseudocode: [
        "limit = 2 * max(start, target)",
        "dist = {start: 0}",
        "queue = [start]",
        "while queue:",
        "    v = pop front",
        "    if v == target: return dist[v]",
        "    for nxt in (v * 2, v - 1):",
        "        if 0 < nxt <= limit and nxt not in dist:",
        "            dist[nxt] = dist[v] + 1",
        "            push nxt",
      ],
      code: `from collections import deque

def broken_calc(start, target):
    limit = 2 * max(start, target)
    dist = {start: 0}
    q = deque([start])
    while q:
        v = q.popleft()
        if v == target:
            return dist[v]
        for nxt in (v * 2, v - 1):
            if 0 < nxt <= limit and nxt not in dist:
                dist[nxt] = dist[v] + 1
                q.append(nxt)`,
      steps: [
        {
          title: "Start the search at 2",
          body:
            "Each display value is a node and each operation is an edge of cost 1. BFS explores by increasing distance, so the first time `target` appears its distance is the minimum.\n\nValues above `limit = 2 * max(start, target) = 6` can never be on a shortest path - overshooting the target only costs extra subtractions - so the search is bounded.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start", value: "2" },
                { name: "target", value: "3" },
                { name: "limit", value: "2 × 3 = 6" },
              ],
            },
            { kind: "hash", label: "dist", entries: [{ key: "2", value: "0", state: "new" }] },
            { kind: "array", label: "queue", values: [2], caption: "front is on the left" },
          ],
        },
        {
          title: "Pop 2: compute 2×2 and 2−1",
          body:
            "Take the front of the queue, v = 2, and compute both neighbours before judging anything: `2 × 2 = 4` and `2 - 1 = 1`.\n\nThese are the only two values reachable from 2 in one operation.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", label: "double", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", label: "subtract", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "4 and 1 are new → enqueue",
          body:
            "Neither 4 nor 1 has been seen, and both are inside `0 < nxt <= 6`. Record `dist[nxt] = dist[2] + 1` and push them: the queue becomes `[4, 1]`.\n\nThe queue is FIFO, so 4 is processed before 1.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "distance", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "2", value: "0" },
                { key: "4", value: "1", state: "new" },
                { key: "1", value: "1", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: [4, 1], states: { 0: "active" }, caption: "front is on the left" },
          ],
        },
        {
          title: "Pop 4: compute 4×2 and 4−1",
          body:
            "Next front is 4. Compute both neighbours: `4 × 2 = 8` and `4 - 1 = 3`.\n\nNo filtering yet - just the raw numbers.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [4, 1],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", label: "double", left: "4", op: "×", right: "2", result: "8" },
            { kind: "calc", label: "subtract", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "8 is over the limit; 3 is new",
          body:
            "Now filter. `8 > limit 6`, so it is discarded. `3` is inside the limit and unseen, so `dist[3] = dist[4] + 1 = 2` and it joins the queue: `[1, 3]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "6",
              result: "True",
              verdict: "too-big",
              verdictText: "over the limit → skip",
            },
            { kind: "calc", label: "distance of 3", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "2", value: "0" },
                { key: "4", value: "1" },
                { key: "1", value: "1" },
                { key: "3", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 1: compute 1×2 and 1−1",
          body:
            "Front is 1 now. Compute its neighbours: `1 × 2 = 2` and `1 - 1 = 0`.\n\nBoth will be rejected, but only after we look at them.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [1, 3],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", label: "double", left: "1", op: "×", right: "2", result: "2" },
            { kind: "calc", label: "subtract", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "dist",
              entries: [{ key: "2", value: "0", state: "found" }],
            },
          ],
        },
        {
          title: "2 is seen, 0 is a dead end",
          body:
            "`2` is already in `dist`, and `0` fails `0 < nxt` (from 0 only 0 and −1 remain). Nothing is enqueued - the queue is `[3]`.\n\nThis is the waste of the forward search: it explores values that lead nowhere.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "nxt = 2", value: "in dist → skip", state: "muted" },
                { name: "nxt = 0", value: "not > 0 → skip", state: "muted" },
              ],
            },
            { kind: "array", label: "queue", values: [3], caption: "only 3 is left" },
          ],
        },
        {
          title: "Pop 3 = target → return 2",
          body:
            "The front is 3, which equals `target`. BFS reached it at distance 2, and no shorter path can exist - every path of length 1 was checked earlier.\n\nReturn `dist[3] = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "2 → 4 → 3" },
          ],
        },
      ],
    },
    {
      id: "reverse-bfs",
      name: "Reverse BFS",
      tagline: "Run the same search backwards from target: undoing ×2 is a halving, so the numbers shrink instead of growing.",
      time: "O(target)",
      space: "O(target)",
      pseudocode: [
        "if start >= target: return start - target",
        "limit = target + 1",
        "dist = {target: 0}",
        "queue = [target]",
        "while queue:",
        "    v = pop front",
        "    if v == start: return dist[v]",
        "    candidates = [v + 1]",
        "    if v even: candidates.append(v // 2)",
        "    for nxt in candidates:",
        "        if nxt <= limit and unseen:",
        "            dist[nxt] = dist[v] + 1",
        "            push nxt",
      ],
      code: `from collections import deque

def broken_calc(start, target):
    if start >= target:
        return start - target
    limit = target + 1
    dist = {target: 0}
    q = deque([target])
    while q:
        v = q.popleft()
        if v == start:
            return dist[v]
        candidates = [v + 1]
        if v % 2 == 0:
            candidates.append(v // 2)
        for nxt in candidates:
            if nxt <= limit and nxt not in dist:
                dist[nxt] = dist[v] + 1
                q.append(nxt)`,
      steps: [
        {
          title: "Reverse the arrows: begin at 3",
          body:
            "A forward edge `v → 2v` becomes `2v → v` (divide by 2) and `v → v-1` becomes `v → v+1`. Starting from `target` and searching down to `start` visits the same path lengths.\n\nThe shortcut `if start >= target` does not apply here (2 < 3), so the queue starts as `[3]` with `limit = target + 1 = 4`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start", value: "2" },
                { name: "target", value: "3" },
                { name: "limit", value: "4" },
              ],
            },
            { kind: "hash", label: "dist", entries: [{ key: "3", value: "0", state: "new" }] },
            { kind: "array", label: "queue", values: [3], caption: "front is on the left" },
          ],
        },
        {
          title: "Pop 3: odd, so only 3+1",
          body:
            "Compute the parity first: `3 mod 2 = 1` - odd. An odd number cannot be the result of a doubling, so the only reverse move is `3 + 1 = 4`.\n\nThe candidates list is just `[4]`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [3],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "vars", items: [{ name: "3 % 2", value: "1 → odd", state: "active" }] },
            { kind: "calc", label: "undo subtract", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Enqueue 4 at distance 1",
          body:
            "4 is new and within the limit, so `dist[4] = dist[3] + 1 = 1` and it is pushed. The queue becomes `[4]`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "distance", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "3", value: "0" },
                { key: "4", value: "1", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: [4], caption: "front is on the left" },
          ],
        },
        {
          title: "Pop 4: compute 4+1 = 5",
          body:
            "Front is 4. The `+1` candidate is always generated: `4 + 1 = 5`.\n\nBut `5 > limit 4`, so this branch will be discarded - the comparison is made at the enqueue check.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [4],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "5 <= limit 4", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "4 is even → append 4 // 2 = 2",
          body:
            "Parity again: `4 mod 2 = 0` - even. So 4 could have been produced by a doubling, and the halving `4 // 2 = 2` is added to the candidates.\n\nCandidates are now `[5, 2]`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "vars", items: [{ name: "4 % 2", value: "0 → even", state: "active" }] },
            { kind: "calc", label: "undo double", left: "4", op: "÷", right: "2", result: "2" },
          ],
        },
        {
          title: "5 is over the limit; 2 passes",
          body:
            "Check each candidate against the bound: `5 <= 4` is false, `2 <= 4` is true. And 2 has not been seen yet.\n\nOnly 2 survives the filter.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "nxt = 5", value: "> limit → skip", state: "muted" },
                { name: "nxt = 2", value: "ok, unseen", state: "found" },
              ],
            },
          ],
        },
        {
          title: "dist[2] = 2, enqueue 2",
          body:
            "Record `dist[2] = dist[4] + 1 = 2` and push it. The queue becomes `[2]`.\n\nWhy is `limit = target + 1` safe? Two `+1`s in a row can always be replaced by a cheaper route, so a shortest reverse path never climbs more than one above target.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "distance", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "3", value: "0" },
                { key: "4", value: "1" },
                { key: "2", value: "2", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: [2], caption: "front is on the left" },
          ],
        },
        {
          title: "Pop 2 = start → return 2",
          body:
            "The front equals `start`, so the reverse path has reached the beginning. Its length equals the forward path length: 2 operations.\n\nThe reverse search only ever visited 3, 4 and 2 - much less than the forward one.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "2 → 4 → 3 walked backwards" },
          ],
        },
      ],
    },
    {
      id: "reverse-greedy",
      name: "Reverse greedy",
      tagline: "Walk target back to start: odd numbers must come from a subtraction, even ones are best halved.",
      time: "O(log target)",
      space: "O(1)",
      pseudocode: [
        "ops = 0",
        "while target > start:",
        "    if target is odd:",
        "        target += 1        # undo a subtraction",
        "    else:",
        "        target //= 2       # undo a doubling",
        "    ops += 1",
        "return ops + start - target",
      ],
      code: `def broken_calc(start, target):
    ops = 0
    while target > start:
        if target % 2 == 1:
            target += 1
        else:
            target //= 2
        ops += 1
    return ops + start - target`,
      steps: [
        {
          title: "Work backwards from 3",
          body:
            "Instead of searching forward, undo operations from `target`. The loop runs while `target` is still above `start`; once it is not, only subtractions remain and their count is `start - target`.\n\nStart with `ops = 0`, target = 3, start = 2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start", value: "2" },
                { name: "target", value: "3" },
                { name: "ops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "3 mod 2 = 1 → odd",
          body:
            "Compute the parity before choosing: `3 % 2 = 1`.\n\nAn odd target cannot be the double of anything, so the last forward operation must have been a subtraction.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "parity", left: "3", op: "%", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "target", value: "3" }, { name: "parity", value: "odd", state: "active" }] },
          ],
        },
        {
          title: "Odd → undo a subtraction: 3 + 1 = 4",
          body:
            "Undo the subtraction by adding 1 back: `3 + 1 = 4`.\n\nThis is forced, not a guess - no doubling produces an odd number.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "target", value: "4", state: "found" }] },
          ],
        },
        {
          title: "ops 0 → 1",
          body: "One reverse operation was used, so count it: `ops = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "ops += 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "ops", value: "1", state: "found" }] },
          ],
        },
        {
          title: "4 mod 2 = 0 → even",
          body:
            "Loop again: `4 > 2`. Compute `4 % 2 = 0` - even.\n\nAn even target could be a double, and halving shrinks the number much faster than subtracting.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "parity", left: "4", op: "%", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "target", value: "4" }, { name: "parity", value: "even", state: "active" }] },
          ],
        },
        {
          title: "Even → undo a doubling: 4 // 2 = 2",
          body:
            "Halve: `4 // 2 = 2`.\n\nWhy is halving always safe for an even target? Going `+1, +1, //2` costs 3 operations and lands on `target/2 + 1`, while `//2, +1` costs 2 and lands on the same value - so +1 on an even number can never win.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "4", op: "÷", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "target", value: "2", state: "found" }] },
          ],
        },
        {
          title: "ops 1 → 2",
          body: "Count the second reverse operation: `ops = 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "ops += 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "ops", value: "2", state: "found" }] },
          ],
        },
        {
          title: "2 > 2? No → stop",
          body:
            "Check the loop condition: `2 > 2` is false, so the while loop ends.\n\nAny remaining distance is covered by plain subtractions: `start - target = 2 - 2 = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "target", value: "2" },
                { name: "start", value: "2" },
                { name: "target > start", value: "False → stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 2 + (2 − 2) = 2",
          body:
            "Add the reverse operations to the leftover subtractions: `ops + start - target = 2 + 0 = 2`.\n\nEach loop iteration halves or bumps the number, so at most O(log target) iterations run - no search at all.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "ops + (start − target)", left: "2", op: "+", right: "0", result: "2" },
            { kind: "answer", label: "return", value: "2", sub: "2 → 4 → 3" },
          ],
        },
      ],
    },
  ],
};
