import type { Lesson } from "../../lib/types";

export const parallelCoursesII: Lesson = {
  question: 1494,
  statement:
    "You are given `n` courses numbered `1` to `n`, a list `relations` where `relations[i] = [prev, next]` means course `prev` must be taken before `next`, and an integer `k`. In one semester you may take at most `k` courses, and only courses whose prerequisites are all taken. Return the minimum number of semesters needed to take all `n` courses.",
  example: {
    input: "n = 4, relations = [[2,1],[3,1],[1,4]], k = 3",
    output: "3",
    explanation: "Semester 1: courses 2 and 3. Semester 2: course 1. Semester 3: course 4.",
  },
  tags: ["Dynamic Programming", "Bit Manipulation", "Graph", "Breadth-First Search"],
  approaches: [
    {
      id: "bfs-all-schedules",
      name: "BFS over every schedule",
      tagline: "Explore every legal set of courses per semester; the shortest route to the full set wins.",
      time: "O(n · 4ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        "for each relation (u, v): prereq[v] |= 1 << u",
        "full = (1 << n) - 1",
        "dist, queue = {0: 0}, deque([0])",
        "while queue:",
        "    mask = queue.popleft()",
        "    avail = untaken courses with prereqs inside mask",
        "    for size in 1 .. min(len(avail), k):",
        "        for combo in combinations(avail, size):",
        "            nxt = mask | combo bits",
        "            if nxt not in dist:",
        "                dist[nxt] = dist[mask] + 1",
        "                queue.append(nxt)",
        "return dist[full]",
      ],
      code: `from collections import deque
from itertools import combinations

def min_semesters(n, relations, k):
    prereq = [0] * n
    for u, v in relations:
        prereq[v - 1] |= 1 << (u - 1)

    full = (1 << n) - 1
    dist, queue = {0: 0}, deque([0])
    while queue:
        mask = queue.popleft()
        avail = [c for c in range(n)
                 if not mask & (1 << c) and mask & prereq[c] == prereq[c]]
        for size in range(1, min(len(avail), k) + 1):
            for combo in combinations(avail, size):
                nxt = mask | sum(1 << c for c in combo)
                if nxt not in dist:
                    dist[nxt] = dist[mask] + 1
                    queue.append(nxt)
    return dist[full]`,
      steps: [
        {
          title: "Prerequisites as bitmasks",
          body:
            "Use 0-based course indexes as bits: course 1 is bit 0, course 4 is bit 3. For each relation `[u, v]`, set bit `u-1` inside `prereq[v-1]`.\n\nIn the canonical example course 1 needs 2 and 3 → `0110`, course 4 needs 1 → `0001`, and courses 2 and 3 need nothing → `0000`.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "prereq (course → needed bits)",
              entries: [
                { key: "1", value: "needs 2, 3 → 0110" },
                { key: "2", value: "needs nothing → 0000" },
                { key: "3", value: "needs nothing → 0000" },
                { key: "4", value: "needs 1 → 0001" },
              ],
            },
          ],
        },
        {
          title: "Seed the search",
          body:
            "`full = 1111` is the goal mask. `dist` maps each reached mask to the semesters spent so far, starting at `{0: 0}`, and the queue starts with the empty mask.\n\nEvery edge costs exactly one semester, so BFS reaches each mask by its shortest schedule first.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "full", value: "1111" },
                { name: "dist[0000]", value: "0" },
              ],
            },
            { kind: "frames", label: "queue (front first)", frames: [{ name: "0000" }] },
          ],
        },
        {
          title: "Pop 0000: what is available?",
          body:
            "Nothing is taken yet. A course is available when its prerequisites are a subset of the mask - for `0000` only courses whose `prereq` is `0000`: 2 and 3.\n\nCourse 1 still misses 2 and 3; course 4 misses 1.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "courses 1..4",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "active", 2: "active", 3: "muted" },
              caption: "available = [2, 3] · blocked = [1, 4]",
            },
            { kind: "vars", items: [{ name: "mask", value: "0000" }] },
          ],
        },
        {
          title: "Every combo of size 1 to 2",
          body:
            "`min(len(avail), k) = min(2, 3) = 2`, so sizes 1 and 2 are legal. The combos are `{2}`, `{3}` and `{2,3}`, producing masks `0010`, `0100` and `0110`.\n\nEach one represents a different choice for the first semester - BFS keeps them all.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "combos",
              entries: [
                { key: "{2}", value: "→ mask 0010" },
                { key: "{3}", value: "→ mask 0100" },
                { key: "{2, 3}", value: "→ mask 0110" },
              ],
            },
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "0010" }, { name: "0100" }, { name: "0110" }],
            },
          ],
        },
        {
          title: "dist = 0 + 1 = 1 for all three",
          body:
            "For each new mask: `dist[nxt] = dist[0000] + 1 = 1`. None of them was visited before, so all three are stored and enqueued.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              label: "dist[0010] = dist[0100] = dist[0110]",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "0000", value: "0" },
                { key: "0010", value: "1", state: "new" },
                { key: "0100", value: "1", state: "new" },
                { key: "0110", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 0010 and 0100: nothing new",
          body:
            "From `0010` (course 2 taken) only course 3 is available → `0110`, already at distance 1. From `0100` (course 3 taken) only course 2 is available → `0110` again.\n\n`if nxt not in dist` rejects both, so no duplicate work is queued.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "frames", label: "queue (front first)", frames: [{ name: "0110" }] },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "0010", value: "1", state: "muted" },
                { key: "0100", value: "1", state: "muted" },
                { key: "0110", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: "0110 already visited" }] },
          ],
        },
        {
          title: "Pop 0110: avail = [1]",
          body:
            "Courses 2 and 3 are taken, so course 1's prerequisites `0110` are fully inside the mask → available. Course 4 still needs `0001` → blocked.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "courses 1..4",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "found", 2: "found", 3: "muted" },
              caption: "available = [1] · blocked = [4]",
            },
            { kind: "vars", items: [{ name: "mask", value: "0110" }] },
          ],
        },
        {
          title: "dist[0111] = 1 + 1 = 2",
          body:
            "The only combo is `{1}` (one available course, `k = 3`). `dist[0111] = dist[0110] + 1 = 2`: two semesters to finish courses 1, 2 and 3.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              label: "dist[0111] = dist[0110] + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "0110", value: "1" },
                { key: "0111", value: "2", state: "new" },
              ],
            },
            { kind: "frames", label: "queue (front first)", frames: [{ name: "0111" }] },
          ],
        },
        {
          title: "Pop 0111: avail = [4]",
          body:
            "Course 4's prerequisite `0001` is inside `0111` → available. It is the only course left.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "courses 1..4",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              caption: "available = [4]",
            },
            { kind: "vars", items: [{ name: "mask", value: "0111" }] },
          ],
        },
        {
          title: "dist[1111] = 2 + 1 = 3",
          body:
            "`dist[1111] = dist[0111] + 1 = 3`. The full mask is reached in three semesters - one of the schedules BFS found.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              label: "dist[1111] = dist[0111] + 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "0111", value: "2" },
                { key: "1111", value: "3", state: "new" },
              ],
            },
            { kind: "frames", label: "queue (front first)", frames: [{ name: "1111" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Popping `1111` finds no available course - everything is taken - and the queue drains. `dist[full] = 3`.\n\nBFS tried every legal schedule, so 3 is the minimum.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "semester 1: {2,3} · semester 2: {1} · semester 3: {4}",
            },
          ],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP",
      tagline: "dp[mask] = fewest semesters to finish exactly that set; always fill the semester with as many available courses as allowed.",
      time: "O(2ⁿ · C(n, k) · n)",
      space: "O(2ⁿ)",
      pseudocode: [
        "for each relation (u, v): prereq[v] |= 1 << u",
        "dp = [∞] * 2ⁿ; dp[0] = 0",
        "for mask in 0 .. 2ⁿ - 1:",
        "    avail = untaken courses with prereqs inside mask",
        "    for combo in combinations(avail, min(len(avail), k)):",
        "        nxt = mask | combo bits",
        "        dp[nxt] = min(dp[nxt], dp[mask] + 1)",
        "return dp[2ⁿ - 1]",
      ],
      code: `from itertools import combinations

def min_semesters(n, relations, k):
    prereq = [0] * n
    for u, v in relations:
        prereq[v - 1] |= 1 << (u - 1)

    dp = [n] * (1 << n)
    dp[0] = 0
    for mask in range(1 << n):
        avail = [c for c in range(n)
                 if not mask & (1 << c) and mask & prereq[c] == prereq[c]]
        for combo in combinations(avail, min(len(avail), k)):
            nxt = mask | sum(1 << c for c in combo)
            dp[nxt] = min(dp[nxt], dp[mask] + 1)
    return dp[-1]`,
      steps: [
        {
          title: "Prerequisite masks",
          body:
            "Same encoding as before: bit `c` means course `c + 1`. Course 1 needs 2 and 3 → `0110`; course 4 needs 1 → `0001`; courses 2 and 3 need nothing.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "prereq (course → needed bits)",
              entries: [
                { key: "1", value: "needs 2, 3 → 0110" },
                { key: "2", value: "needs nothing → 0000" },
                { key: "3", value: "needs nothing → 0000" },
                { key: "4", value: "needs 1 → 0001" },
              ],
            },
          ],
        },
        {
          title: "dp = ∞ everywhere, dp[0] = 0",
          body:
            "`dp[mask]` is the fewest semesters to finish exactly the courses in `mask`. For `n = 4` there are 16 masks, all initialised to the sentinel `n = 4` (∞), except the empty mask at 0.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "dp[0000]", value: "0" },
                { name: "dp[others]", value: "∞ (4)" },
              ],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0000", value: "0", state: "found" },
                { key: "0001", value: "∞" },
                { key: "0110", value: "∞" },
                { key: "1111", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "mask = 0000 → avail = [2, 3]",
          body:
            "The loop visits masks in increasing order. For `0000` no course is taken, so only courses without prerequisites qualify: 2 and 3.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "courses 1..4",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "active", 2: "active", 3: "muted" },
              caption: "available = [2, 3]",
            },
            { kind: "vars", items: [{ name: "mask", value: "0000" }] },
          ],
        },
        {
          title: "Take as many as allowed: min(2, 3) = 2",
          body:
            "There are 2 available courses and `k = 3`, so the only combo is `{2, 3}` → `nxt = 0110`.\n\nTaking fewer than possible is never better: a course taken earlier can only unlock others sooner.",
          pseudoLine: 5,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why exactly min(avail, k)?",
            text: "If you skip an available course now, you can only take it later - so the finish time never improves. Filling the semester is always at least as good, which cuts the branching from all subsets to one combination size.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "avail", value: "[2, 3]" },
                { name: "k", value: "3" },
                { name: "take", value: "min(2, 3) = 2" },
              ],
            },
            {
              kind: "hash",
              label: "combo",
              entries: [{ key: "{2, 3}", value: "nxt = 0110" }],
            },
          ],
        },
        {
          title: "dp[0110] = min(∞, 0 + 1) = 1",
          body:
            "The candidate is `dp[0000] + 1 = 1` and the old value was ∞, so `dp[0110]` becomes 1: one semester finishes courses 2 and 3.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "dp[0110] = dp[0000] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0000", value: "0" },
                { key: "0110", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Masks 0001–0101: dp stays ∞",
          body:
            "Masks no schedule has reached keep the sentinel 4. Their candidate is `4 + 1 = 5`, which never beats an existing value - so they are processed but change nothing.\n\nThe ascending loop is still safe: every improvement is discovered from a mask that was itself reached earlier.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0001", value: "∞", state: "muted" },
                { key: "0010", value: "∞", state: "muted" },
                { key: "0011", value: "∞", state: "muted" },
                { key: "0100", value: "∞", state: "muted" },
                { key: "0101", value: "∞", state: "muted" },
                { key: "0110", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask = 0110 → avail = [1]",
          body:
            "Courses 2 and 3 are taken. Course 1's prerequisites `0110` are inside the mask → available; course 4 still needs `0001` → blocked.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "courses 1..4",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "found", 2: "found", 3: "muted" },
              caption: "available = [1] · blocked = [4]",
            },
            { kind: "vars", items: [{ name: "mask", value: "0110" }] },
          ],
        },
        {
          title: "dp[0111] = min(∞, 1 + 1) = 2",
          body:
            "Only `{1}` is available, so `nxt = 0111` and the candidate is `1 + 1 = 2` - better than ∞.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "dp[0111] = dp[0110] + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0110", value: "1" },
                { key: "0111", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask = 0111 → avail = [4]",
          body:
            "Course 4's only prerequisite, course 1, is taken → available. Courses 1, 2 and 3 are already done.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "courses 1..4",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              caption: "available = [4]",
            },
            { kind: "vars", items: [{ name: "mask", value: "0111" }] },
          ],
        },
        {
          title: "dp[1111] = min(∞, 2 + 1) = 3",
          body:
            "Take `{4}` → `nxt = 1111` and the candidate is `2 + 1 = 3`. The full mask receives its final value.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "dp[1111] = dp[0111] + 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0111", value: "2" },
                { key: "1111", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return dp[1111] = 3",
          body:
            "`dp[-1]` is the full mask, since `1111` is the last index. Each of the 2ⁿ masks is processed once and enumerates one combination of at most `k` courses - far fewer branches than trying every subset size.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(2ⁿ · C(n, k) · n) time · O(2ⁿ) space",
            },
          ],
        },
      ],
    },
  ],
};
