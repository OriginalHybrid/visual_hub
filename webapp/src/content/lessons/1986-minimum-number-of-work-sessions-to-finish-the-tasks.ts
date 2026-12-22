import type { Lesson } from "../../lib/types";

export const minNumberOfWorkSessions: Lesson = {
  question: 1986,
  statement:
    "There are `n` tasks, where task `i` takes `tasks[i]` hours. A work session lasts at most `sessionTime` hours, and you may put any number of tasks into one session as long as their total time fits. Return the minimum number of sessions needed to finish every task.",
  example: {
    input: "tasks = [1,2,3], sessionTime = 3",
    output: "2",
    explanation: "One session finishes tasks 1 and 2 (1 + 2 = 3), another finishes task 3 - 2 sessions.",
  },
  tags: ["Array", "Dynamic Programming", "Backtracking", "Bit Manipulation", "Memoization"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Place each task into an open session with room, or start a new one - and keep the smallest count.",
      time: "O(nⁿ) worst case",
      space: "O(n)",
      pseudocode: [
        "best = n                         # one task per session always works",
        "search(i, loads):                # loads[j] = hours used in session j",
        "    if i == n: best = min(best, len(loads)); return",
        "    for j in range(len(loads)):",
        "        if loads[j] + tasks[i] <= session_time:",
        "            loads[j] += tasks[i]; search(i + 1); loads[j] -= tasks[i]",
        "    loads.append(tasks[i]); search(i + 1); loads.pop()",
        "search(0, [])",
        "return best",
      ],
      code: `def min_sessions(tasks, session_time):
    best = len(tasks)
    def search(i, loads):
        nonlocal best
        if i == len(tasks):
            best = min(best, len(loads))
            return
        for j in range(len(loads)):
            if loads[j] + tasks[i] <= session_time:
                loads[j] += tasks[i]
                search(i + 1, loads)
                loads[j] -= tasks[i]
        loads.append(tasks[i])
        search(i + 1, loads)
        loads.pop()
    search(0, [])
    return best`,
      steps: [
        {
          title: "Try every assignment",
          body:
            "A solution is a partition of the tasks into sessions. Backtracking places one task at a time: either into an existing session that has room, or into a brand-new one.\n\n`loads` keeps the used hours of each open session; `best` starts at `n` because one task per session always works.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tasks",
              values: [1, 2, 3],
              states: { 0: "active" },
              caption: "place task 0 first",
            },
            { kind: "vars", items: [{ name: "loads", value: "[]" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Task 1: open a session",
          body:
            "There is no session to fit into yet, so the only choice is a new one: `loads = [1]`.\n\nThen recurse to the next task.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tasks",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "array",
              label: "loads (used hours)",
              values: [1],
              caption: "one session with 1 hour used",
            },
          ],
        },
        {
          title: "Task 2 fits: 1 + 2 = 3",
          body:
            "Check the only session: `1 + 2 = 3 ≤ 3` - it fits exactly. Add the task and recurse with `loads = [3]`.\n\nAfter the recursive call returns, the code undoes the add to try other placements.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tasks",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ sessionTime 3 → fits",
            },
            { kind: "array", label: "loads (used hours)", values: [3] },
          ],
        },
        {
          title: "Task 3 doesn't fit → second session",
          body:
            "`3 + 3 = 6 > 3`, so task 3 cannot join the first session. The check on line 9 fails, no other session exists, and line 13 appends a new one: `loads = [3, 3]`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "too-big",
              verdictText: "6 > sessionTime 3",
            },
            {
              kind: "array",
              label: "loads (used hours)",
              values: [3, 3],
              states: { 0: "muted", 1: "active" },
            },
          ],
        },
        {
          title: "All placed → best = 2",
          body:
            "At `i = 3` every task is placed and two sessions are in use, so `best = min(3, 2) = 2`.\n\nThe search keeps exploring - another branch might try `[1]`, `[2, 3]`? It cannot: 2 + 3 = 5 > 3 - so 2 is the best possible here.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "loads at the leaf",
              values: [3, 3],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "sessions", value: "2" },
                { name: "best", value: "min(3, 2) = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Once every branch is explored, `best` holds the minimum number of sessions: 2.\n\nThis search is exponential, but it is the honest starting point - the next approaches make it smarter.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "session split",
              entries: [
                { key: "session 1", value: "tasks 1 + 2 = 3 h", state: "found" },
                { key: "session 2", value: "task 3 = 3 h", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "minimum sessions" },
          ],
        },
      ],
    },
    {
      id: "sorted-backtracking-with-pruning",
      name: "Sort + prune",
      tagline: "Place the biggest tasks first so bad branches collapse early - and stop any branch that can't beat the record.",
      time: "O(nⁿ) worst · pruned",
      space: "O(n)",
      pseudocode: [
        "sort tasks, biggest first",
        "best = n",
        "search(i, loads):",
        "    if len(loads) >= best: return      # cannot beat the record",
        "    if i == n: best = len(loads); return",
        "    for each distinct load j that fits tasks[i]:",
        "        loads[j] += tasks[i]; search(i + 1); loads[j] -= tasks[i]",
        "    loads.append(tasks[i]); search(i + 1); loads.pop()",
        "search(0, [])",
        "return best",
      ],
      code: `def min_sessions(tasks, session_time):
    tasks.sort(reverse=True)
    best = len(tasks)
    def search(i, loads):
        nonlocal best
        if len(loads) >= best:
            return
        if i == len(tasks):
            best = len(loads)
            return
        seen = set()
        for j in range(len(loads)):
            if loads[j] + tasks[i] <= session_time and loads[j] not in seen:
                seen.add(loads[j])
                loads[j] += tasks[i]
                search(i + 1, loads)
                loads[j] -= tasks[i]
        loads.append(tasks[i])
        search(i + 1, loads)
        loads.pop()
    search(0, [])
    return best`,
      steps: [
        {
          title: "Big tasks first",
          body:
            "Sorting descending places the 3-hour task first. Big tasks leave little room, so impossible branches fail early - and the pruning below cuts them immediately.\n\nSorted: `[3, 2, 1]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tasks (sorted)",
              values: [3, 2, 1],
              caption: "same tasks, biggest first",
            },
          ],
        },
        {
          title: "best = 3, then place 3",
          body:
            "`best` starts at `n = 3` (one task per session). The first task opens the first session: `loads = [3]`.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tasks (sorted)",
              values: [3, 2, 1],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "array", label: "loads", values: [3] },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "2 doesn't fit: 3 + 2 = 5",
          body:
            "The only session has 3 hours used, so `3 + 2 = 5 > 3`. Task 2 must open a second session: `loads = [3, 2]`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "too-big",
              verdictText: "5 > sessionTime 3",
            },
            { kind: "array", label: "loads", values: [3, 2], states: { 0: "muted", 1: "active" } },
          ],
        },
        {
          title: "1 fits: 2 + 1 = 3",
          body:
            "Try each session in order. Session 1: `3 + 1 = 4 > 3` - no. Session 2: `2 + 1 = 3 ≤ 3` - yes.\n\n`loads` becomes `[3, 3]` and we recurse.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > 3 → skip session 1",
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ 3 → fits session 2",
            },
            { kind: "array", label: "loads", values: [3, 3], states: { 0: "muted", 1: "found" } },
          ],
        },
        {
          title: "All placed → best = 2",
          body:
            "At `i = 3` every task is placed with only 2 sessions, so `best = 2`.\n\nFrom now on every branch that already uses 2 sessions can be abandoned.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "loads", values: [3, 3] },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Prune: 3 sessions can't beat 2",
          body:
            "Backtracking undoes the placement and tries opening a third session: `loads = [3, 2, 1]`.\n\nBefore doing any work, `len(loads) = 3 >= best = 2` returns immediately - even if the rest fit perfectly, this branch needs 3 sessions.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "loads", values: [3, 2, 1], states: { 2: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search", args: "i = 3 · loads [3, 2, 1]", state: "returning" },
                { name: "search", args: "i = 2 · loads [3, 2]", state: "waiting" },
                { name: "search", args: "i = 1 · loads [3]", state: "waiting" },
                { name: "search", args: "i = 0 · loads []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Every remaining branch is pruned the same way, so the final answer is the best found: 2 sessions.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "session split",
              entries: [
                { key: "session 1", value: "task 3 = 3 h", state: "found" },
                { key: "session 2", value: "tasks 2 + 1 = 3 h", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "best" },
          ],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP",
      tagline: "One mask per finished-task subset, storing the fewest sessions and the least hours used in the last one.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        "n = len(tasks); full = (1 << n) - 1",
        "dp[mask] = (sessions, used)      # best for finishing exactly mask",
        "dp[0] = (0, session_time)        # pretend the last session is full",
        "for mask in 0..full-1:",
        "    for each task i not in mask:",
        "        if used + tasks[i] <= session_time:",
        "            cand = (sessions, used + tasks[i])",
        "        else:",
        "            cand = (sessions + 1, tasks[i])",
        "        dp[mask | 1<<i] = min(dp[mask | 1<<i], cand)",
        "return dp[full][0]",
      ],
      code: `def min_sessions(tasks, session_time):
    n = len(tasks)
    full = (1 << n) - 1
    dp = [(0, session_time)] + [(float("inf"), float("inf"))] * full
    for mask in range(full):
        for i in range(n):
            if mask & (1 << i):
                continue
            sessions, used = dp[mask]
            if used + tasks[i] <= session_time:
                cand = (sessions, used + tasks[i])
            else:
                cand = (sessions + 1, tasks[i])
            dp[mask | (1 << i)] = min(dp[mask | (1 << i)], cand)
    return dp[full][0]`,
      steps: [
        {
          title: "A mask = finished tasks",
          body:
            "With `n = 3` a mask is a 3-bit number: bit `i` set means task `i` is done. `full = 111` is the goal, and `dp[mask]` stores the best `(sessions, hours used in the last session)` pair for finishing exactly `mask`.\n\nSeed `dp[0] = (0, session_time)`: zero sessions, and the \"last session\" is pretended full so the first task opens a new one.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tasks",
              values: [1, 2, 3],
              indexLabels: ["bit 0", "bit 1", "bit 2"],
            },
            {
              kind: "hash",
              label: "dp · mask → (sessions, used)",
              entries: [{ key: "000", value: "(0, 3)", state: "active" }],
              emptyHint: "every other mask is ∞",
            },
            { kind: "vars", items: [{ name: "full", value: "111 = 7" }] },
          ],
        },
        {
          title: "mask 000: all tasks start a session",
          body:
            "From `(0, 3)` no task fits: `3 + 1 = 4`, `3 + 2 = 5`, `3 + 3 = 6` - all above 3. So each candidate opens a session: `(1, task)`.\n\n`dp[001] = (1, 1)`, `dp[010] = (1, 2)`, `dp[100] = (1, 3)`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > 3 → new session",
            },
            {
              kind: "vars",
              items: [
                { name: "3 + 2", value: "5 > 3 → new session" },
                { name: "3 + 3", value: "6 > 3 → new session" },
              ],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "000", value: "(0, 3)", state: "muted" },
                { key: "001", value: "(1, 1)", state: "new" },
                { key: "010", value: "(1, 2)", state: "new" },
                { key: "100", value: "(1, 3)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 001: task 2 fits",
          body:
            "`dp[001] = (1, 1)`: one session open with 1 hour used. Adding task 2: `1 + 2 = 3 ≤ 3`, so it stays in that session: `(1, 1 + 2) = (1, 3)` for `mask 011`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ 3 → same session",
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "001", value: "(1, 1)", state: "active" },
                { key: "011", value: "(1, 3)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 001: task 3 doesn't fit",
          body:
            "Adding task 3: `1 + 3 = 4 > 3` - it needs a fresh session, so the candidate is `(1 + 1, 3) = (2, 3)` for `mask 101`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > 3 → new session",
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "001", value: "(1, 1)", state: "active" },
                { key: "101", value: "(2, 3)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 010: one fit, one new session",
          body:
            "`dp[010] = (1, 2)`. Task 1 fits: `2 + 1 = 3` → `(1, 3)`, the same value `011` already has. Task 3 does not: `2 + 3 = 5` → `(2, 3)` for `mask 110`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "fits → (1, 3)",
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "too-big",
              verdictText: "5 > 3 → (2, 3)",
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "010", value: "(1, 2)", state: "active" },
                { key: "011", value: "(1, 3)", state: "muted" },
                { key: "110", value: "(2, 3)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 100: min replaces worse pairs",
          body:
            "`dp[100] = (1, 3)`. Task 1: `3 + 1 = 4 > 3` → candidate `(2, 1)`. Compare with the stored `(2, 3)`: same sessions, fewer hours used → `(2, 1)` wins.\n\nTask 2 similarly replaces `(2, 3)` with `(2, 2)` at `mask 110`. Fewer used hours means more room in the last session - never worse.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "101", value: "min((2, 3), (2, 1)) = (2, 1)" },
                { name: "110", value: "min((2, 3), (2, 2)) = (2, 2)" },
              ],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "100", value: "(1, 3)", state: "active" },
                { key: "101", value: "(2, 1) ← was (2, 3)", state: "found" },
                { key: "110", value: "(2, 2) ← was (2, 3)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 011 reaches the full mask",
          body:
            "`dp[011] = (1, 3)`: one session, completely full. Task 3: `3 + 3 = 6 > 3` → `(2, 3)`, written into `dp[111]`.\n\nThe other routes into `111` (from `101` and `110`) give `(2, 3)` as well.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "too-big",
              verdictText: "6 > 3 → new session",
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "011", value: "(1, 3)", state: "active" },
                { key: "111", value: "(2, 3)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return dp[111][0] = 2",
          body:
            "The full mask means every task is done, and its pair says: 2 sessions, 3 hours used in the last one.\n\nReturn only the session count: 2.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [{ key: "111", value: "(2, 3)", state: "found" }],
            },
            { kind: "answer", label: "return", value: "2", sub: "dp[111][0] - minimum sessions" },
          ],
        },
      ],
    },
  ],
};
