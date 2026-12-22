import type { Lesson } from "../../lib/types";

export const jumpGameVII: Lesson = {
  question: 1871,
  statement:
    "You are given a 0-indexed binary string `s` and two integers `minJump` and `maxJump`. Starting at index 0, you may jump from index `i` to any index `j` such that `i + minJump <= j <= i + maxJump` and `s[j] == '0'`. Return `true` if you can reach index `n - 1`.",
  example: {
    input: 's = "011010", minJump = 2, maxJump = 3',
    output: "true",
    explanation: "0 → 3 → 5 works: the jump lengths are 3 and 2 (both within [2, 3]) and s[3] = s[5] = '0'.",
  },
  tags: ["String", "Dynamic Programming", "Breadth-First Search"],
  approaches: [
    {
      id: "bfs",
      name: "BFS over positions",
      tagline: "Explore every legal jump from every reachable index; stop when n - 1 comes off the queue.",
      time: "O(n · maxJump)",
      space: "O(n)",
      pseudocode: [
        "queue = [0], seen = {0}",
        "while queue is not empty:",
        "    i = queue.popleft()",
        "    if i == n - 1: return true",
        "    for j from i + minJump to min(i + maxJump, n - 1):",
        "        if s[j] == '0' and j not in seen:",
        "            seen.add(j)",
        "            queue.append(j)",
        "return false",
      ],
      code: `from collections import deque

def can_reach(s, min_jump, max_jump):
    n = len(s)
    q = deque([0])
    seen = {0}
    while q:
        i = q.popleft()
        if i == n - 1:
            return True
        for j in range(i + min_jump, min(i + max_jump + 1, n)):
            if s[j] == '0' and j not in seen:
                seen.add(j)
                q.append(j)
    return False`,
      steps: [
        {
          title: "Start at index 0",
          body:
            'A position enters the queue only when some legal chain of jumps reaches it, so the queue is exactly our set of reachable indices. It starts as `[0]`.\n\nFor `s = "011010"` with `minJump = 2` and `maxJump = 3`, the legal landing range from 0 is `[2, 3]`.',
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[0]" },
                { name: "seen", value: "{0}" },
                { name: "minJump", value: "2" },
                { name: "maxJump", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pop 0, scan j = 2..3",
          body:
            "Take the front of the queue: `i = 0`. Every jump must land between `i + minJump = 2` and `i + maxJump = 3` - that range is the highlighted window.\n\nWe test the window left to right, starting with `s[2]`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              window: { from: 2, to: 3 },
              states: { 0: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j range", value: "[2, 3]" },
              ],
            },
          ],
        },
        {
          title: "s[2] = '1' → blocked",
          body:
            "Index 2 holds a `1`, and jumps may only land on `'0'`. Nothing is added, so move to the next candidate, index 3.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              window: { from: 2, to: 3 },
              states: { 0: "visited", 2: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "s[3] = '0' → enqueue 3",
          body:
            "Index 3 is a `0` and has not been seen, so mark it and push it: `seen = {0, 3}`, `queue = [3]`.\n\nBFS only explores 3 after the current window is finished - that is what makes it breadth-first.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              states: { 0: "visited", 2: "out", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[3]" },
                { name: "seen", value: "{0, 3}" },
              ],
            },
          ],
        },
        {
          title: "Pop 3, scan j = 5..5",
          body:
            "Next `i = 3`. The range `[5, 6]` is clipped to the string, leaving only index 5.\n\n`s[5] = '0'` - the last index is free.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              window: { from: 5, to: 5 },
              states: { 0: "visited", 3: "active", 5: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "j range", value: "[5, 5]" },
              ],
            },
          ],
        },
        {
          title: "s[5] = '0' → enqueue 5",
          body: "Push 5: the queue becomes `[5]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              states: { 0: "visited", 3: "visited", 5: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[5]" },
                { name: "seen", value: "{0, 3, 5}" },
              ],
            },
          ],
        },
        {
          title: "Pop 5 = n - 1 → true",
          body:
            "The next pop is index 5, which is `n - 1` - the target. Return `true`.\n\nThe cost: every reachable index scans its whole window, and windows overlap heavily, so the worst case is O(n · maxJump).",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              states: { 0: "found", 3: "found", 5: "found" },
              connectors: [
                { from: 0, to: 3, label: "3", tone: "mint" },
                { from: 3, to: 5, label: "2", tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "0 → 3 → 5" },
          ],
        },
      ],
    },
    {
      id: "dp-sliding-window",
      name: "DP + sliding window",
      tagline: "Count how many reachable indices sit in the jump window, then slide that window one step at a time.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp[0] = true, window = 0",
        "for i from 1 to n-1:",
        "    if i >= minJump: window += dp[i - minJump]",
        "    if i > maxJump: window -= dp[i - maxJump - 1]",
        "    dp[i] = window > 0 and s[i] == '0'",
        "return dp[n-1]",
      ],
      code: `def can_reach(s, min_jump, max_jump):
    n = len(s)
    dp = [False] * n
    dp[0] = True
    window = 0
    for i in range(1, n):
        if i >= min_jump:
            window += dp[i - min_jump]
        if i > max_jump:
            window -= dp[i - max_jump - 1]
        dp[i] = window > 0 and s[i] == '0'
    return dp[-1]`,
      steps: [
        {
          title: "dp[i] = can we land on i?",
          body:
            "`dp[i]` is true when index i is reachable. We start on 0, so `dp[0] = True`.\n\nIndex i is reachable when `s[i] == '0'` and some reachable j lies in `[i - maxJump, i - minJump]`. Re-scanning that window for every i costs O(n · maxJump); instead `window` counts how many reachable indices are inside it right now.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "F", "F"],
            },
            { kind: "vars", items: [{ name: "window", value: "0" }] },
          ],
        },
        {
          title: "i = 1: window is empty",
          body:
            "`i = 1` is below `minJump = 2`, so nothing enters the window, and `1 > maxJump` is false, so nothing leaves. `window = 0` → `dp[1] = False`.\n\n(`s[1]` is `'1'` anyway.)",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "F", "F"],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "window", value: "0" }] },
          ],
        },
        {
          title: "i = 2: add dp[0] to the window",
          body:
            "Now `i >= minJump` (2 ≥ 2), so index `i - minJump = 0` enters the window: `window = 0 + 1 = 1`.\n\n`i > maxJump` is still false - nothing leaves yet.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "F", "F"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "window", value: "1" }] },
          ],
        },
        {
          title: "i = 2: blocked by s[2] = '1'",
          body:
            "`window = 1 > 0`, so a reachable predecessor exists - but `s[2] = '1'`, so we cannot stand there: `dp[2] = False`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              states: { 2: "compare" },
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "F", "F"],
              states: { 2: "active" },
            },
            { kind: "vars", items: [{ name: "window", value: "1" }] },
          ],
        },
        {
          title: "i = 3: add dp[1] = 0",
          body:
            "`i - minJump = 1` enters the window, but `dp[1] = False`, so the count does not move: `window = 1 + 0 = 1`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "F", "F"],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "3" }, { name: "window", value: "1" }] },
          ],
        },
        {
          title: "i = 3: s[3] = '0' → dp[3] = true",
          body: "`window = 1 > 0` and `s[3] = '0'`: index 3 is reachable - that is the jump 0 → 3.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              states: { 3: "found" },
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "T", "F", "F"],
              states: { 3: "found" },
            },
            { kind: "vars", items: [{ name: "window", value: "1" }] },
          ],
        },
        {
          title: "i = 4: dp[0] leaves the window",
          body:
            "Two changes this round: `dp[2] = 0` enters (adds nothing), then `i > maxJump` (4 > 3) so `dp[i - maxJump - 1] = dp[0] = 1` leaves.\n\n`window = 1 + 0 - 1 = 0` - it now counts reachable indices in `[1, 2]`, and both are false.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "1 + 0",
              op: "−",
              right: "1",
              result: "0",
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "T", "F", "F"],
              states: { 0: "out", 2: "out" },
            },
            { kind: "vars", items: [{ name: "i", value: "4" }, { name: "window", value: "0" }] },
          ],
        },
        {
          title: "i = 4: dp[4] = false",
          body:
            "`window = 0` → no reachable predecessor in range: `dp[4] = False`.\n\n(`s[4] = '1'` too.)",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              states: { 4: "compare" },
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "T", "F", "F"],
              states: { 4: "active" },
            },
            { kind: "vars", items: [{ name: "window", value: "0" }] },
          ],
        },
        {
          title: "i = 5: add dp[3]",
          body: "`dp[5 - 2] = dp[3] = True` enters the window: `window = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "T", "F", "F"],
              states: { 3: "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "5" }, { name: "window", value: "1" }] },
          ],
        },
        {
          title: "i = 5: remove dp[1]",
          body: "`dp[5 - 3 - 1] = dp[1] = 0` leaves: `window = 1 - 0 = 1`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "T", "F", "F"],
              states: { 1: "out" },
            },
            { kind: "vars", items: [{ name: "i", value: "5" }, { name: "window", value: "1" }] },
          ],
        },
        {
          title: "i = 5: s[5] = '0' → dp[5] = true",
          body: "`window = 1 > 0` and `s[5] = '0'`: the last index is reachable - that is the jump 3 → 5.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "0", "1", "0"],
              chars: true,
              states: { 5: "found" },
            },
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "T", "F", "T"],
              states: { 5: "found" },
            },
            { kind: "vars", items: [{ name: "window", value: "1" }] },
          ],
        },
        {
          title: "return dp[-1] = true",
          body:
            "`dp[5]` is true, so return `true`.\n\nEvery index is processed once and each window update is O(1) - O(n) total, with no repeated scans.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
