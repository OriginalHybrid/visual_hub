import type { Lesson } from "../../lib/types";

export const minimumDifficultyOfAJobSchedule: Lesson = {
  question: 1335,
  statement:
    "You must finish all jobs in order over exactly `d` days, with at least one job per day. A day's difficulty is the hardest job scheduled that day. Return the minimum total difficulty over all schedules, or `-1` if there are fewer jobs than days.",
  example: {
    input: "jobDifficulty = [6,5,4,3,2,1], d = 2",
    output: "7",
    explanation:
      "Put the first five jobs on day 1 (max 6) and the last job on day 2 (max 1): 6 + 1 = 7. Splitting any earlier makes the second day's max at least 2, so the total is at least 8.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force-cuts",
      name: "Brute force: try every cut",
      tagline: "Recursively choose where each day ends and take the best of all partitions.",
      time: "O(2ⁿ · n)",
      space: "O(d) call stack",
      pseudocode: [
        "if n < d: return -1",
        "best(start, days):",
        "    if days == 1: return max(job[start:])",
        "    result = ∞",
        "    hardest = 0",
        "    for cut in range(start, n - days + 1):",
        "        hardest = max(hardest, job[cut])",
        "        result = min(result, hardest + best(cut + 1, days - 1))",
        "    return result",
        "return best(0, d)",
      ],
      code: `def min_difficulty(job, d):
    n = len(job)
    if n < d:
        return -1
    def best(start, days):
        if days == 1:
            return max(job[start:])
        result = float("inf")
        hardest = 0
        for cut in range(start, n - days + 1):
            hardest = max(hardest, job[cut])
            result = min(result, hardest + best(cut + 1, days - 1))
        return result
    return best(0, d)`,
      steps: [
        {
          title: "6 jobs, 2 days - feasible",
          body:
            "Every day needs at least one job, so a schedule exists only if `n >= d`. Here 6 ≥ 2, so we continue.\n\nThe recursive helper `best(start, days)` answers: the cheapest way to schedule `job[start:]` over exactly `days` days.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "jobDifficulty",
              values: [6, 5, 4, 3, 2, 1],
              caption: "jobs must stay in this order",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "d", value: "2" },
                { name: "n < d?", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Day 1 takes only job 0",
          body:
            "Inside `best(0, 2)` we try the first possible cut: day 1 owns `[0..0]`, so its hardest job is 6 and day 2 must handle the rest.\n\nThat means a recursive call `best(1, 1)` - one job range left, one day left.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "start=1, days=1", state: "active" },
                { name: "best", args: "start=0, days=2", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "job",
              values: [6, 5, 4, 3, 2, 1],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "hardest", value: "6" }, { name: "cut", value: "0" }] },
          ],
        },
        {
          title: "One day left: max(5,4,3,2,1) = 5",
          body:
            "The base case `days == 1` takes everything that remains on a single day, so its difficulty is the maximum of the rest: 5.\n\nThe first complete schedule costs `6 + 5 = 11`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "start=1, days=1", state: "returning" },
                { name: "best", args: "start=0, days=2", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "job",
              values: [6, 5, 4, 3, 2, 1],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" },
              caption: "day 2 = [5,4,3,2,1], max 5",
            },
            { kind: "calc", label: "candidate", left: "6", op: "+", right: "5", result: "11", verdictText: "first full schedule" },
          ],
        },
        {
          title: "cut = 1: 6 + 4 = 10",
          body:
            "Back in `best(0, 2)`, move the cut right: day 1 is now `[6, 5]`, but its maximum stays 6 because 5 is smaller. Day 2 is `[4, 3, 2, 1]` with max 4.\n\n`hardest` is updated incrementally to 6, and the candidate `6 + 4 = 10` beats 11.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "job",
              values: [6, 5, 4, 3, 2, 1],
              states: { 1: "active" },
              window: { from: 0, to: 1 },
              caption: "day 1 = [6,5] → max 6",
            },
            { kind: "calc", label: "hardest + best(2, 1)", left: "6", op: "+", right: "4", result: "10", verdict: "match", verdictText: "10 < 11 → new best" },
            { kind: "vars", items: [{ name: "result", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Cuts 2, 3, 4: 9, 8, 7",
          body:
            "The same two lines repeat for the remaining cuts. Because the array is decreasing, `hardest` stays 6 and only the last day's maximum shrinks: `6+3`, `6+2`, `6+1`.\n\nEvery partition was checked - the best is 7.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidate per cut",
              values: [11, 10, 9, 8, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
              indexLabels: ["cut 0", "cut 1", "cut 2", "cut 3", "cut 4"],
              caption: "min is 7",
            },
            { kind: "vars", items: [{ name: "result", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "`best(0, 2)` returns 7 and the outer function passes it on. Correct - but the recursion re-solves overlapping subproblems, which is exactly what the next approach fixes.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "7", sub: "day 1 = [6,5,4,3,2] · day 2 = [1]" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "Same recursion, but cache dp(i, days) so each subproblem is solved at most once.",
      time: "O(d · n²)",
      space: "O(d · n)",
      pseudocode: [
        "if n < d: return -1",
        "memo = {}",
        "dp(i, days):",
        "    if days == 1: return max(job[i:])",
        "    if (i, days) in memo: return memo[(i, days)]",
        "    result, hardest = ∞, 0",
        "    for j in range(i, n - days + 1):",
        "        hardest = max(hardest, job[j])",
        "        result = min(result, hardest + dp(j + 1, days - 1))",
        "    memo[(i, days)] = result",
        "    return result",
        "return dp(0, d)",
      ],
      code: `def min_difficulty(job, d):
    n = len(job)
    if n < d:
        return -1
    memo = {}
    def dp(i, days):
        if days == 1:
            return max(job[i:])
        if (i, days) in memo:
            return memo[(i, days)]
        result, hardest = float("inf"), 0
        for j in range(i, n - days + 1):
            hardest = max(hardest, job[j])
            result = min(result, hardest + dp(j + 1, days - 1))
        memo[(i, days)] = result
        return result
    return dp(0, d)`,
      steps: [
        {
          title: "Cache starts empty",
          body:
            "The code is the brute force plus one dictionary: `memo[(i, days)]` stores the answer for a subproblem once it is computed.\n\nNothing is cached yet, so `dp(0, 2)` will have to compute from scratch.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "memo", entries: [], emptyHint: "(i, days) → answer" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dp", args: "i=0, days=2", state: "active" }],
            },
          ],
        },
        {
          title: "dp(0, 2) is not in memo",
          body:
            "The lookup `(0, 2) in memo` misses, so we run the loop over every possible end of day 1: `j = 0 .. 4`.\n\nEach `j` calls `dp(j + 1, 1)` - a base case - and keeps the smallest `hardest + dp(...)`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "memo", entries: [], emptyHint: "no hit for (0, 2)" },
            { kind: "vars", items: [{ name: "lookup (0, 2)", value: "miss", state: "muted" }, { name: "j range", value: "0 .. 4" }] },
          ],
        },
        {
          title: "j = 0: 6 + max(5..1) = 11",
          body:
            "For `j = 0`, day 1 is just `[6]` and `dp(1, 1)` is the max of the rest: 5. Candidate 11.\n\nNotice the base case returns immediately - only states with `days >= 2` are worth caching, which is what `memo` holds.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp", args: "i=1, days=1", state: "returning" },
                { name: "dp", args: "i=0, days=2", state: "active" },
              ],
            },
            { kind: "calc", left: "6", op: "+", right: "5", result: "11", verdictText: "first candidate" },
          ],
        },
        {
          title: "j = 1: 6 + 4 = 10",
          body:
            "`dp(2, 1)` returns 4, so the candidate is 10 and `result` improves to 10.\n\nThe remaining `j` values give 9, 8 and 7 - the same candidates as the brute force.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "6", op: "+", right: "4", result: "10", verdict: "match", verdictText: "10 < 11 → improve" },
            {
              kind: "array",
              label: "candidate per j",
              values: [11, 10, 9, 8, 7],
              states: { 4: "found" },
              caption: "computed one by one",
            },
          ],
        },
        {
          title: "Store it: memo[(0, 2)] = 7",
          body:
            "After the loop the best candidate (7) is written into the cache before returning.\n\nIf another branch ever asks for `dp(0, 2)` again, the lookup on line 9 returns 7 in O(1) instead of redoing all the work.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(0, 2)", value: "7", state: "new" }] },
            { kind: "vars", items: [{ name: "states", value: "≤ d · n = 12" }, { name: "work per state", value: "O(n)" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "The answer is the same, but the guarantee is different: there are at most `d · n` distinct `(i, days)` states, each doing O(n) work, so the whole run is O(d · n²) instead of exponential.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "7", sub: "O(d · n²) time · O(d · n) space" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill a d × n table day by day: dp[day][j] is the best plan for the first j+1 jobs in day+1 days.",
      time: "O(d · n²)",
      space: "O(d · n)",
      pseudocode: [
        "if n < d: return -1",
        "dp = d x n table of ∞",
        "dp[0][0] = job[0]",
        "for j in range(1, n):",
        "    dp[0][j] = max(dp[0][j - 1], job[j])",
        "for day in range(1, d):",
        "    for j in range(day, n):",
        "        hardest = 0",
        "        for k in range(j, day - 1, -1):",
        "            hardest = max(hardest, job[k])",
        "            dp[day][j] = min(dp[day][j], dp[day - 1][k - 1] + hardest)",
        "return dp[d - 1][n - 1]",
      ],
      code: `def min_difficulty(job, d):
    n = len(job)
    if n < d:
        return -1
    dp = [[float("inf")] * n for _ in range(d)]
    dp[0][0] = job[0]
    for j in range(1, n):
        dp[0][j] = max(dp[0][j - 1], job[j])
    for day in range(1, d):
        for j in range(day, n):
            hardest = 0
            for k in range(j, day - 1, -1):
                hardest = max(hardest, job[k])
                dp[day][j] = min(dp[day][j], dp[day - 1][k - 1] + hardest)
    return dp[d - 1][n - 1]`,
      steps: [
        {
          title: "A 2 × 6 table of ∞",
          body:
            "`dp[day][j]` will hold the minimum difficulty for the first `j + 1` jobs using exactly `day + 1` days. Nothing is scheduled yet, so every cell starts at infinity.\n\nOnly cells with `j >= day` (enough jobs for the days) will ever be filled.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["∞", "∞", "∞", "∞", "∞", "∞"],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
              ],
              caption: "row = day (0-based) · column = index of the last job",
            },
          ],
        },
        {
          title: "One day: prefix maxima",
          body:
            "With a single day, all first `j + 1` jobs land on it, so the difficulty is the running maximum. The first row fills as `6, 6, 6, 6, 6, 6`.\n\nThis row is the base case the second day builds on.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [6, 6, 6, 6, 6, 6],
                ["∞", "∞", "∞", "∞", "∞", "∞"],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "found", "0,4": "found", "0,5": "found" },
            },
            {
              kind: "array",
              label: "job",
              values: [6, 5, 4, 3, 2, 1],
              states: { 0: "active" },
              caption: "prefix max never drops below 6",
            },
          ],
        },
        {
          title: "day 1, j = 1: last day = [5]",
          body:
            "Now fill row 1. For `j = 1` the last day can only start at `k = 1`: it owns `[5]`, so `hardest = 5` and the candidate is `dp[0][0] + 5 = 6 + 5 = 11`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [6, 6, 6, 6, 6, 6],
                ["∞", 11, "∞", "∞", "∞", "∞"],
              ],
              states: { "1,1": "found" },
            },
            { kind: "calc", label: "dp[0][0] + max([5])", left: "6", op: "+", right: "5", result: "11", verdictText: "only split for j = 1" },
          ],
        },
        {
          title: "j = 2: 6 + 4 = 10 beats 11",
          body:
            "For `j = 2` there are two starts for the last day. First `k = 2`: `hardest = 4`, candidate `6 + 4 = 10`.\n\nThen `k = 1`: `hardest = max(5, 4) = 5`, candidate `6 + 5 = 11` - worse, so the cell keeps 10.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [6, 6, 6, 6, 6, 6],
                ["∞", 11, 10, "∞", "∞", "∞"],
              ],
              states: { "1,2": "found" },
            },
            { kind: "calc", label: "k = 2", left: "6", op: "+", right: "4", result: "10", verdict: "match", verdictText: "keep 10" },
            { kind: "calc", label: "k = 1", left: "6", op: "+", right: "5", result: "11", verdict: "too-big", verdictText: "11 > 10 → discard" },
          ],
        },
        {
          title: "j = 3 → 9",
          body:
            "Three starts are tried: `k = 3` gives `6 + 3 = 9`, the best so far in this cell. `k = 2` gives 10 and `k = 1` gives 11, both worse.\n\nThe reverse `k` loop is what makes `hardest` incremental: it grows as the last day expands left.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [6, 6, 6, 6, 6, 6],
                ["∞", 11, 10, 9, "∞", "∞"],
              ],
              states: { "1,3": "found" },
            },
            { kind: "calc", label: "k = 3", left: "6", op: "+", right: "3", result: "9", verdict: "match", verdictText: "best for j = 3" },
          ],
        },
        {
          title: "j = 4 → 8 and j = 5 → 7",
          body:
            "The same process finishes the row: `j = 4` can do no better than `6 + 2 = 8`, and `j = 5` gets `6 + 1 = 7`.\n\nRow 1 is now `[∞, 11, 10, 9, 8, 7]` - each cell the best of all splits of its prefix.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [6, 6, 6, 6, 6, 6],
                ["∞", 11, 10, 9, 8, 7],
              ],
              states: { "1,4": "found", "1,5": "found" },
            },
          ],
        },
        {
          title: "Return dp[1][5] = 7",
          body:
            "The last cell is the answer for all 6 jobs in 2 days: 7.\n\nEvery state is computed once and the inner loop is O(n), so the table costs O(d · n²). Keeping only the previous row would shrink the memory to O(n).",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "7", sub: "O(d · n²) time · O(d · n) space" },
          ],
        },
      ],
    },
  ],
};
