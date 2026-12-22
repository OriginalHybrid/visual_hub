import type { Lesson } from "../../lib/types";

export const maximumNumberOfEventsThatCanBeAttendedII: Lesson = {
  question: 1751,
  statement:
    "You are given `events`, where `events[i] = [startDay, endDay, value]` is an event worth `value` that runs from `startDay` to `endDay`. You may attend at most `k` events, and attended events may not overlap - the next event must start after the previous one ends. Return the maximum total value you can collect.",
  example: {
    input: "events = [[1,2,4],[3,4,3],[2,3,10]], k = 2",
    output: "10",
    explanation: "Attend [2,3,10] for 10, or [1,2,4] then [3,4,3] for 7. The best total is 10.",
  },
  tags: ["Array", "Binary Search", "Dynamic Programming", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force search",
      tagline: "Explore every subset of events, attend what fits, and keep the best total.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "sort events by start time",
        "best = 0",
        "dfs(i, last_end, picked, total):",
        "    best = max(best, total)",
        "    if i == n or picked == k: return",
        "    if events[i].start > last_end:              # attend",
        "        dfs(i+1, events[i].end, picked+1, total + events[i].value)",
        "    dfs(i+1, last_end, picked, total)           # skip",
        "dfs(0, 0, 0, 0)",
        "return best",
      ],
      code: `def max_value(events, k):
    events.sort()
    best = 0

    def dfs(i, last_end, picked, total):
        nonlocal best
        best = max(best, total)
        if i == len(events) or picked == k:
            return
        start, end, value = events[i]
        if start > last_end:                    # attend event i
            dfs(i + 1, end, picked + 1, total + value)
        dfs(i + 1, last_end, picked, total)      # skip event i

    dfs(0, 0, 0, 0)
    return best`,
      steps: [
        {
          title: "Try every subset",
          body:
            "Sort by start day, then explore each event twice: attend it (if it does not overlap) or skip it. `picked` caps the number attended at `k`, `total` sums the values, and `best` remembers the largest total seen.\n\nWith 3 events there are 2³ = 8 subsets - small here, but the count doubles with every event.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "events (sorted by start)",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: { "0,0": "active" },
              caption: "columns: start · end · value",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "best", value: "0" },
                { name: "subsets", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Root call: nothing picked yet",
          body:
            "`dfs(0, last_end=0, picked=0, total=0)` first records the empty lineup: `best = max(0, 0) = 0`.\n\nThen it branches. The stack lists the calls in progress, the active one on top.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(i=0)", args: "last_end=0 · picked=0 · total=0", state: "active" }],
            },
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: { "0,0": "active" },
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Attend event 0: 0 + 4 = 4",
          body:
            "Event 0 `[1,2,4]` starts on day 1, after `last_end = 0`, so attending is legal. The next call gets `last_end = 2` (its end), `picked = 1` and `total = 0 + 4 = 4`.\n\nIn that new frame `best` becomes 4.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(i=1)", args: "last_end=2 · picked=1 · total=4", state: "active" },
                { name: "dfs(i=0)", args: "last_end=0 · picked=0 · total=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Event 1 overlaps: 2 > 2 is false",
          body:
            "The next candidate is `[2,3,10]`. It starts on day 2, but the attended event ends on day 2 - sharing a day means overlap, so `start > last_end` fails.\n\nThis branch is dropped: the 10 is not added after event 0.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "active",
                "1,1": "compare",
                "1,2": "compare",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "2" },
                { name: "last_end", value: "2" },
                { name: "2 > 2", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Event 2 after event 0: 4 + 3 = 7",
          body:
            "Backtracking, event 2 `[3,4,3]` is tried: it starts on day 3, after end day 2, so it fits. New total `4 + 3 = 7`, and `best` becomes 7.\n\nThis is the lineup `[1,2]` + `[3,4]`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
              },
            },
            { kind: "calc", label: "total", left: "4", op: "+", right: "3", result: "7" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(i=3)", args: "last_end=4 · picked=2 · total=7", state: "returning" },
                { name: "dfs(i=2)", args: "last_end=2 · picked=1 · total=4", state: "waiting" },
                { name: "dfs(i=1)", args: "last_end=2 · picked=1 · total=4", state: "waiting" },
                { name: "dfs(i=0)", args: "last_end=0 · picked=0 · total=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Event 1 alone: 0 + 10 = 10",
          body:
            "Now the root's skip branch: event 0 is abandoned and `dfs(1, last_end=0, ...)` tries event 1 `[2,3,10]` directly. `2 > 0`, legal - total `0 + 10 = 10`.\n\nNew best: 10, better than 7.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
            },
            {
              kind: "calc",
              label: "total",
              left: "0",
              op: "+",
              right: "10",
              result: "10",
              verdict: "match",
              verdictText: "new best",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(i=2)", args: "last_end=3 · picked=1 · total=10", state: "active" },
                { name: "dfs(i=1)", args: "last_end=0 · picked=0 · total=0", state: "waiting" },
                { name: "dfs(i=0)", args: "last_end=0 · picked=0 · total=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Event 2 after event 1: 3 > 3 is false",
          body:
            "Trying event 2 `[3,4,3]` after event 1: it starts on day 3, exactly when event 1 ends, so it overlaps. Rejected.\n\nThe pair `[2,3]` + `[3,4]` is impossible - the best two-event lineup remains 7.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: {
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "active",
                "2,1": "compare",
                "2,2": "compare",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "3" },
                { name: "last_end", value: "3" },
                { name: "3 > 3", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Event 2 alone: 3 < 10",
          body:
            "The last unexplored lineup is event 2 by itself, reached by skipping everything before it: `total = 0 + 3 = 3`. Smaller than the best 10, so `best` does not change.\n\nAll 8 subsets have now been measured.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "calc",
              label: "total",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
              verdict: "too-small",
              verdictText: "3 < best 10",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(i=3)", args: "last_end=4 · picked=1 · total=3", state: "returning" },
                { name: "dfs(i=2)", args: "last_end=0 · picked=0 · total=0", state: "waiting" },
                { name: "dfs(i=1)", args: "last_end=0 · picked=0 · total=0", state: "waiting" },
                { name: "dfs(i=0)", args: "last_end=0 · picked=0 · total=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Best of all subsets: 10",
          body:
            "Every legal lineup was scored and the maximum is 10 - the single event `[2,3,10]`. The search is correct but wasteful: overlapping subproblems are re-explored from scratch.\n\nThe DP approaches reuse those results instead.",
          pseudoLine: 10,
          codeLine: 16,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "2ⁿ lineups for n events - at n = 30 that is a billion branches for a problem solvable in n · k.",
          },
          visual: [
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            { kind: "answer", label: "return", value: "10", sub: "best lineup: the single event [2,3,10]" },
          ],
        },
      ],
    },
    {
      id: "dp-linear-prev",
      name: "DP + linear scan",
      tagline: "Sort by end time, then decide per event: skip it, or attend it on top of the last compatible prefix.",
      time: "O(n² · k)",
      space: "O(n · k)",
      pseudocode: [
        "sort events by end time",
        "dp = (n+1) × (k+1) table of zeros",
        "for i in 1..n:",
        "    prev = i - 1                  # last event that may come before i",
        "    while prev > 0 and events[prev-1].end >= events[i-1].start:",
        "        prev -= 1",
        "    for j in 1..k:",
        "        dp[i][j] = max(dp[i-1][j], dp[prev][j-1] + events[i-1].value)",
        "return dp[n][k]",
      ],
      code: `def max_value(events, k):
    events.sort(key=lambda e: e[1])
    dp = [[0] * (k + 1) for _ in range(len(events) + 1)]
    for i in range(1, len(events) + 1):
        start, end, value = events[i - 1]
        prev = i - 1
        while prev > 0 and events[prev - 1][1] >= start:
            prev -= 1
        for j in range(1, k + 1):
            dp[i][j] = max(dp[i - 1][j], dp[prev][j - 1] + value)
    return dp[-1][-1]`,
      steps: [
        {
          title: "Sort by end time",
          body:
            "DP needs a fixed order where every earlier event ends no later than the current one. Sorting by end time gives that: `[1,2]`, `[2,3]`, `[3,4]`.\n\nThe end days `[2, 3, 4]` are then increasing, which is what makes the backward scan valid.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "events sorted by end",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              caption: "columns: start · end · value",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "dp[i][j]: first i events, j picks",
          body:
            "A table of zeros with `n + 1 = 4` rows and `k + 1 = 3` columns. Row 0 is the empty prefix - no events, no value.\n\nRow `i` will be filled from row `i - 1` (skip event i) or from an earlier row `prev` (attend it).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "active" },
              caption: "rows = prefix of events · columns = picks used",
            },
          ],
        },
        {
          title: "i = 1: prev starts at 0",
          body:
            "For event 0 `[1,2,4]` the code sets `prev = i - 1 = 0`, then asks whether the event before `prev` ends at or after day 1.\n\n`prev` is already 0, so the while loop does not even run: nothing can precede event 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "start", value: "1" },
                { name: "prev", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 1: max(0, 0 + 4) = 4",
          body:
            "Skip event 0: `dp[0][1] = 0`. Attend it: `dp[prev][j-1] + value = dp[0][0] + 4 = 4`. The max is 4.\n\nFor `j = 2` the same happens with `j - 1 = 1`: `max(dp[0][2]=0, dp[0][1]+4=4) = 4`. Row 1 becomes `[0, 4, 4]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 4, 4],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "1,1": "found", "1,2": "found", "0,0": "compare", "0,1": "compare" },
            },
            { kind: "calc", label: "attend", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "skip", value: "0" },
                { name: "take", value: "4", state: "new" },
                { name: "max", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: walk prev back 1 → 0",
          body:
            "Event 1 `[2,3,10]` starts on day 2. Start at `prev = 1` and test `events[0].end >= start`: `2 >= 2` is true - event 0 would overlap - so step `prev` back to 0.\n\nNow `prev = 0` stops the loop: only the empty prefix can precede event 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: {
                "0,0": "compare",
                "0,1": "compare",
                "0,2": "compare",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "2" },
                { name: "events[0].end", value: "2" },
                { name: "2 >= 2", value: "true", state: "active" },
                { name: "prev", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 2: 10 beats 4",
          body:
            "Skip: `dp[1][1] = 4`. Attend: `dp[0][0] + 10 = 10`. So `dp[2][1] = 10`.\n\nFor `j = 2`: `max(dp[1][2]=4, dp[0][1]+10=10) = 10` - one event worth 10 is still the best with two picks.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 4, 4],
                [0, 10, 10],
                [0, 0, 0],
              ],
              states: { "2,1": "found", "2,2": "found", "1,1": "compare" },
            },
            { kind: "calc", label: "attend", left: "0", op: "+", right: "10", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "skip", value: "4" },
                { name: "take", value: "10", state: "new" },
                { name: "max", value: "10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: walk prev back 2 → 1",
          body:
            "Event 2 `[3,4,3]` starts on day 3. `events[1].end >= 3`: `3 >= 3` true → `prev = 1`. Then `events[0].end >= 3`: `2 >= 3` false → stop.\n\nSo `[1,2,4]` is the last event that can precede event 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "compare",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "3" },
                { name: "3 >= 3", value: "true" },
                { name: "2 >= 3", value: "false", state: "muted" },
                { name: "prev", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 3: max(10, 4 + 3) = 10",
          body:
            "Skip: `dp[2][2] = 10`. Attend: `dp[1][1] + 3 = 4 + 3 = 7`. Keep 10.\n\n`dp[3][1]` is also 10: `max(dp[2][1]=10, dp[1][0]+3=3)`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 4, 4],
                [0, 10, 10],
                [0, 10, 10],
              ],
              states: { "3,1": "found", "3,2": "found", "1,1": "compare" },
            },
            {
              kind: "calc",
              label: "attend",
              left: "4",
              op: "+",
              right: "3",
              result: "7",
              verdict: "too-small",
              verdictText: "7 < 10 → keep 10",
            },
          ],
        },
        {
          title: "Return 10",
          body:
            "The last row holds the best value for every number of picks; the answer is the last cell, `dp[3][2] = 10`.\n\nScanning backward for `prev` is `O(n)` per event, so this DP is `O(n² · k)`. The next approach makes that lookup logarithmic.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 4, 4],
                [0, 10, 10],
                [0, 10, 10],
              ],
              states: { "3,2": "found" },
            },
            { kind: "answer", label: "return", value: "10", sub: "O(n²·k) time · O(n·k) space" },
          ],
        },
      ],
    },
    {
      id: "dp-binary-search",
      name: "DP + binary search",
      tagline: "Same recurrence, but prev is found with bisect over the sorted end days.",
      time: "O(n log n + n · k)",
      space: "O(n · k)",
      pseudocode: [
        "sort events by end time",
        "ends = [event.end for each event]",
        "dp = (n+1) × (k+1) table of zeros",
        "for i in 1..n:",
        "    start, value = events[i-1].start, events[i-1].value",
        "    prev = bisect_left(ends, start)     # events ending before start",
        "    for j in 1..k:",
        "        dp[i][j] = max(dp[i-1][j], dp[prev][j-1] + value)",
        "return dp[n][k]",
      ],
      code: `import bisect

def max_value(events, k):
    events.sort(key=lambda e: e[1])
    ends = [e[1] for e in events]
    dp = [[0] * (k + 1) for _ in range(len(events) + 1)]
    for i in range(1, len(events) + 1):
        start, end, value = events[i - 1]
        prev = bisect.bisect_left(ends, start)
        for j in range(1, k + 1):
            dp[i][j] = max(dp[i - 1][j], dp[prev][j - 1] + value)
    return dp[-1][-1]`,
      steps: [
        {
          title: "Sort by end time",
          body:
            "Same DP skeleton as before, but the previous compatible event is found with binary search. Sorting by end gives `[1,2,4]`, `[2,3,10]`, `[3,4,3]`.\n\nThe end days are strictly increasing - a sorted array we can search.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "events sorted by end",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              caption: "columns: start · end · value",
            },
          ],
        },
        {
          title: "ends = [2, 3, 4]",
          body:
            "One end day per event, in sorted order. Any `start` can now be located with one binary search instead of a backward walk.\n\nThe label under each cell is the event it belongs to.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [2, 3, 4],
              indexLabels: ["e0", "e1", "e2"],
              caption: "the same events, sorted by end day",
            },
          ],
        },
        {
          title: "dp table of zeros",
          body:
            "`dp[i][j]` = best value using the first `i` events with at most `j` attended. Row 0 is the empty prefix.\n\nEverything starts at 0.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              caption: "4 rows (prefixes) × 3 columns (picks)",
            },
          ],
        },
        {
          title: "i = 1: bisect ends for 1",
          body:
            "Event 0 `[1,2,4]` starts on day 1. `bisect_left([2,3,4], 1)` looks at the first end: `2 ≥ 1`, so the answer is index 0.\n\n`prev = 0`: no event ends before day 1, so only the empty prefix can precede it.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [2, 3, 4],
              states: { 0: "found" },
              pointers: [{ name: "prev", index: 0 }],
              caption: "first end ≥ 1 is at index 0",
            },
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1" },
                { name: "prev", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 1: 0 + 4 = 4",
          body:
            "Skip: `dp[0][1] = 0`. Attend: `dp[prev][j-1] + value = dp[0][0] + 4 = 4`.\n\nFor `j = 2`: `dp[0][1] + 4 = 4`. The row becomes `[0, 4, 4]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 4, 4],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "1,1": "found", "1,2": "found", "0,0": "compare" },
            },
            { kind: "calc", label: "attend", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "skip", value: "0" },
                { name: "take", value: "4", state: "new" },
                { name: "max", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: bisect ends for 2",
          body:
            "Event 1 `[2,3,10]` starts on day 2. `bisect_left([2,3,4], 2)` returns 0 again, because `ends[0] = 2 ≥ 2`.\n\nSo `prev = 0` - event 0, ending on day 2, overlaps an event starting on day 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [2, 3, 4],
              states: { 0: "found", 1: "muted", 2: "muted" },
              pointers: [{ name: "prev", index: 0 }],
              caption: "first end ≥ 2 is at index 0",
            },
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: {
                "0,0": "compare",
                "0,1": "compare",
                "0,2": "compare",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "2" },
                { name: "prev", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 2: 10 beats 4",
          body:
            "Skip: `dp[1][1] = 4`. Attend: `dp[0][0] + 10 = 10` → `dp[2][1] = 10`.\n\nAnd `dp[2][2] = max(dp[1][2]=4, dp[0][1]+10=10) = 10`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 4, 4],
                [0, 10, 10],
                [0, 0, 0],
              ],
              states: { "2,1": "found", "2,2": "found", "1,1": "compare" },
            },
            { kind: "calc", label: "attend", left: "0", op: "+", right: "10", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "skip", value: "4" },
                { name: "take", value: "10", state: "new" },
                { name: "max", value: "10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: bisect ends for 3",
          body:
            "Event 2 `[3,4,3]` starts on day 3. Searching `[2,3,4]`: `2 < 3` → discard index 0; `3 ≥ 3` → index 1 is the first end that is not too early.\n\n`prev = 1`: exactly one event, `[1,2,4]`, ends before day 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [2, 3, 4],
              states: { 0: "out", 1: "found", 2: "muted" },
              pointers: [{ name: "prev", index: 1 }],
              caption: "first end ≥ 3 is at index 1",
            },
            {
              kind: "matrix",
              label: "events",
              rows: [
                [1, 2, 4],
                [2, 3, 10],
                [3, 4, 3],
              ],
              states: {
                "0,0": "compare",
                "0,1": "compare",
                "0,2": "compare",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "3" },
                { name: "prev", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 3: max(10, 4 + 3) = 10",
          body:
            "Skip: `dp[2][2] = 10`. Attend: `dp[1][1] + 3 = 4 + 3 = 7`.\n\nThe best stays 10 - attending event 2 cannot beat the single 10-value event.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 4, 4],
                [0, 10, 10],
                [0, 10, 10],
              ],
              states: { "3,1": "found", "3,2": "found", "1,1": "compare" },
            },
            {
              kind: "calc",
              label: "attend",
              left: "4",
              op: "+",
              right: "3",
              result: "7",
              verdict: "too-small",
              verdictText: "7 < 10 → keep 10",
            },
          ],
        },
        {
          title: "Return dp[-1][-1] = 10",
          body:
            "The final cell is the best value with at most `k = 2` events: 10. Sorting is `O(n log n)` and each of the `n · k` cells does one binary search - `O(n log n + n·k)`, the optimal approach.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 4, 4],
                [0, 10, 10],
                [0, 10, 10],
              ],
              states: { "3,2": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "10",
              sub: "O(n log n + n·k) time · O(n·k) space",
            },
          ],
        },
      ],
    },
  ],
};
