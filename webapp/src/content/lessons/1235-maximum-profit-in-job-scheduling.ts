import type { Lesson } from "../../lib/types";

export const maximumProfitInJobScheduling: Lesson = {
  question: 1235,
  statement:
    "You are given `n` jobs: job `i` runs from `startTime[i]` to `endTime[i]` and pays `profit[i]`. Choose a subset of jobs that do not overlap (a job may start exactly when another ends) and return the maximum total profit.",
  example: {
    input: "startTime = [1, 2, 3, 3], endTime = [3, 4, 5, 6], profit = [50, 10, 40, 70]",
    output: "120",
    explanation: "Jobs 0 (1 → 3, profit 50) and 3 (3 → 6, profit 70) do not overlap: 50 + 70 = 120.",
  },
  tags: ["Array", "Binary Search", "Dynamic Programming", "Sorting"],
  approaches: [
    {
      id: "try-every-choice",
      name: "Try every choice",
      tagline: "Recursively skip or take each job, jumping past everything it overlaps.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "jobs = sort by start time",
        "best(i):",
        "    if i == n: return 0",
        "    s, e, p = jobs[i]",
        "    skip = best(i + 1)",
        "    j = first index > i whose start >= e",
        "    take = p + best(j)",
        "    return max(skip, take)",
        "return best(0)",
      ],
      code: `def job_scheduling(start, end, profit):
    jobs = sorted(zip(start, end, profit))
    def best(i):
        if i == len(jobs):
            return 0
        s, e, p = jobs[i]
        skip = best(i + 1)
        j = i + 1
        while j < len(jobs) and jobs[j][0] < e:
            j += 1
        take = p + best(j)
        return max(skip, take)
    return best(0)`,
      steps: [
        {
          title: "Sort jobs by start time",
          body:
            "The input is three parallel arrays. Pair them into `(start, end, profit)` triples and sort by start time, so two jobs overlap exactly when the later one starts before the earlier one ends.\n\nAll indexes below refer to this sorted order.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              caption: "columns: start · end · profit",
            },
          ],
        },
        {
          title: "Base case: best(4) = 0",
          body:
            "The recursion dives through `skip` branches: `best(0)` → `best(1)` → `best(2)` → `best(3)` → `best(4)`. Index 4 is past the last job, so it returns 0.\n\nThis 0 seeds every `max` on the way back up.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i = 4", state: "active" },
                { name: "best", args: "i = 3", state: "waiting" },
                { name: "best", args: "i = 2", state: "waiting" },
                { name: "best", args: "i = 1", state: "waiting" },
                { name: "best", args: "i = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "4" }, { name: "returns", value: "0" }] },
          ],
        },
        {
          title: "best(3): max(0, 70 + 0) = 70",
          body:
            "Job 3 is `(3, 6, 70)`. Skipping it gives `best(4) = 0`. To take it, the next job must start at 6 or later - there is none, so `j = 4` and `take = 70 + best(4) = 70`.\n\nCompare: `max(0, 70) = 70`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              states: { "3,0": "active", "3,1": "active", "3,2": "active" },
              caption: "columns: start · end · profit",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i = 3", state: "active" },
                { name: "best", args: "i = 2", state: "waiting" },
                { name: "best", args: "i = 1", state: "waiting" },
                { name: "best", args: "i = 0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "70", op: "+", right: "0", result: "70" },
            { kind: "vars", items: [{ name: "skip", value: "0" }, { name: "take", value: "70", state: "found" }, { name: "best(3)", value: "70", state: "found" }] },
          ],
        },
        {
          title: "best(2): max(70, 40 + 0) = 70",
          body:
            "Job 2 is `(3, 5, 40)`. Skip → `best(3) = 70`. Take → no job after index 2 starts at 5 or later (`j = 4`), so `take = 40 + 0 = 40`.\n\n`max(70, 40) = 70`: skipping is better.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
              caption: "columns: start · end · profit",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i = 2", state: "active" },
                { name: "best", args: "i = 1", state: "waiting" },
                { name: "best", args: "i = 0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "40", op: "+", right: "0", result: "40" },
            { kind: "vars", items: [{ name: "skip", value: "70", state: "found" }, { name: "take", value: "40" }, { name: "best(2)", value: "70", state: "found" }] },
          ],
        },
        {
          title: "best(1): scan past the overlap",
          body:
            "Job 1 is `(2, 4, 10)` and ends at 4. `j` starts at 2: `jobs[2]` starts at 3 < 4 → `j = 3`; `jobs[3]` starts at 3 < 4 → `j = 4`. The while stops at the end of the list.\n\nSo taking job 1 leaves no compatible job: `take = 10 + best(4) = 10`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              states: { "1,0": "active", "1,1": "active", "2,0": "compare", "3,0": "compare" },
              caption: "starts 3 and 3 are both < end 4",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "i = 1", state: "active" },
                { name: "best", args: "i = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "j", value: "4" }, { name: "jobs[j]", value: "past the end" }] },
          ],
        },
        {
          title: "best(1): max(70, 10) = 70",
          body:
            "Compare the branches: `skip = best(2) = 70`, `take = 10`. Since `max(70, 10) = 70`, job 1 is not worth taking.\n\nNote the trade-off: taking it would block jobs 2 and 3, which together are worth more.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
              caption: "columns: start · end · profit",
            },
            { kind: "vars", items: [{ name: "skip", value: "70", state: "found" }, { name: "take", value: "10" }, { name: "best(1)", value: "70", state: "found" }] },
          ],
        },
        {
          title: "best(0): max(70, 50 + 70) = 120",
          body:
            "Job 0 is `(1, 3, 50)`. Skip → `best(1) = 70`. Take → the first job starting at 3 or later is index 2 (`j = 2`), so `take = 50 + best(2) = 50 + 70 = 120`.\n\n`max(70, 120) = 120` - taking job 0 wins.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "2,0": "found", "2,1": "found", "2,2": "found" },
              caption: "job 0 hands over to job 2",
            },
            { kind: "calc", left: "50", op: "+", right: "70", result: "120", verdict: "match", verdictText: "max(70, 120) = 120" },
            { kind: "vars", items: [{ name: "skip", value: "70" }, { name: "take", value: "120", state: "found" }, { name: "best(0)", value: "120", state: "found" }] },
          ],
        },
        {
          title: "Return 120",
          body:
            "`best(0)` returns 120: jobs 0 and 3 (`1→3` and `3→6`).\n\nThe recursion tries both branches at every job, so the worst case is exponential - the DP approaches below fix that.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "3,0": "found", "3,1": "found", "3,2": "found" },
              caption: "chosen: jobs 0 and 3",
            },
            { kind: "answer", label: "return", value: "120", sub: "jobs 0 + 3 · 50 + 70" },
          ],
        },
      ],
    },
    {
      id: "dp-bisect",
      name: "Sort by end + DP (bisect)",
      tagline: "dp[i] = best using the first i jobs; binary-search the latest job that ends before job i starts.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort jobs by end time",
        "ends = sorted end times",
        "dp = [0] * (n + 1)",
        "for i in 1..n:",
        "    s, p = start and profit of job i",
        "    j = number of the first i-1 ends that are <= s",
        "    dp[i] = max(dp[i-1], dp[j] + p)",
        "return dp[n]",
      ],
      code: `import bisect
def job_scheduling(start, end, profit):
    jobs = sorted(zip(end, start, profit))
    ends = [e for e, s, p in jobs]
    dp = [0] * (len(jobs) + 1)
    for i, (e, s, p) in enumerate(jobs, 1):
        j = bisect.bisect_right(ends, s, 0, i - 1)
        dp[i] = max(dp[i - 1], dp[j] + p)
    return dp[-1]`,
      steps: [
        {
          title: "Sort by end time",
          body:
            "The DP walks jobs in order of **end time**. Sorting `(end, start, profit)` triples does that, and `ends = [3, 4, 5, 6]` is the sorted list we will binary-search later.\n\n`start` and `profit` travel along with each end.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "jobs (in end order)",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              caption: "columns: start · end · profit",
            },
            { kind: "array", label: "ends", values: [3, 4, 5, 6] },
          ],
        },
        {
          title: "dp[i] = best using first i jobs",
          body:
            "`dp` has `n + 1` slots, all 0. `dp[0] = 0` is the empty prefix; `dp[i]` will hold the best profit using only jobs `0..i-1`.\n\nFill it left to right - each `dp[i]` depends only on smaller indexes.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "dp", values: [0, 0, 0, 0, 0], caption: "dp[0] = empty prefix · dp[i] = best using jobs 0..i-1" },
            { kind: "array", label: "ends", values: [3, 4, 5, 6] },
          ],
        },
        {
          title: "i = 1: no end ≤ 1 → j = 0",
          body:
            "Job 1 is `(end 3, start 1, profit 50)`. Compatible jobs must end at or before `s = 1`; comparing with `ends = [3, 4, 5, 6]`, even the smallest end 3 is too big → `j = 0`.\n\n`take = dp[0] + 50 = 0 + 50 = 50`, so `dp[1] = max(dp[0]=0, 50) = 50`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "ends vs s = 1", values: [3, 4, 5, 6], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" }, caption: "no end is ≤ 1" },
            { kind: "array", label: "dp", values: [0, 50, 0, 0, 0], states: { 0: "found", 1: "active" } },
            { kind: "calc", left: "0", op: "+", right: "50", result: "50" },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "dp[1]", value: "max(0, 50) = 50", state: "found" }] },
          ],
        },
        {
          title: "i = 2: still j = 0",
          body:
            "Job 2 is `(4, 2, 10)`. `ends[0] = 3 > 2`, so again no compatible job: `j = 0`.\n\n`take = dp[0] + 10 = 10`; `dp[2] = max(dp[1]=50, 10) = 50` - the earlier best carries forward.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "ends vs s = 2", values: [3, 4, 5, 6], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" }, caption: "no end is ≤ 2" },
            { kind: "array", label: "dp", values: [0, 50, 50, 0, 0], states: { 1: "found", 2: "active" } },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10" },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "dp[2]", value: "max(50, 10) = 50", state: "found" }] },
          ],
        },
        {
          title: "i = 3: ends[0] = 3 ≤ 3 → j = 1",
          body:
            "Job 3 is `(5, 3, 40)`. Now `s = 3` and `ends[0] = 3` fits (`≤`); `ends[1] = 4 > 3`, so exactly one job is compatible: `j = 1`.\n\n`take = dp[1] + 40 = 50 + 40 = 90`; `dp[3] = max(dp[2]=50, 90) = 90`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "ends vs s = 3", values: [3, 4, 5, 6], states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" }, caption: "only ends[0] = 3 is ≤ 3" },
            { kind: "array", label: "dp", values: [0, 50, 50, 90, 0], states: { 1: "active", 3: "active" } },
            { kind: "calc", left: "50", op: "+", right: "40", result: "90" },
            { kind: "vars", items: [{ name: "j", value: "1" }, { name: "dp[3]", value: "max(50, 90) = 90", state: "found" }] },
          ],
        },
        {
          title: "i = 4: j = 1 again, take 120",
          body:
            "Job 4 is `(6, 3, 70)` - it starts at 3 too, so `j = 1` again.\n\n`take = dp[1] + 70 = 50 + 70 = 120`; `dp[4] = max(dp[3]=90, 120) = 120`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "ends vs s = 3", values: [3, 4, 5, 6], states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" } },
            { kind: "array", label: "dp", values: [0, 50, 50, 90, 120], states: { 1: "active", 3: "found", 4: "active" } },
            { kind: "calc", left: "50", op: "+", right: "70", result: "120", verdict: "match", verdictText: "beats dp[3] = 90" },
            { kind: "vars", items: [{ name: "j", value: "1" }, { name: "dp[4]", value: "max(90, 120) = 120", state: "found" }] },
          ],
        },
        {
          title: "Return dp[4] = 120",
          body:
            "The last slot holds the answer: 120. Sorting costs O(n log n); the n binary searches add O(log n) each, and the DP update is O(1).\n\nTotal: O(n log n) time, O(n) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "dp (final)", values: [0, 50, 50, 90, 120], states: { 0: "muted", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "answer", label: "return", value: "120", sub: "jobs 0 + 3 · O(n log n)" },
          ],
        },
      ],
    },
    {
      id: "sweep-heap",
      name: "Sweep with a heap",
      tagline: "Process jobs by start; pop finished schedules keeping the best profit, then push the new job.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort jobs by start time",
        "heap, best = [], 0",
        "for s, e, p in jobs:",
        "    while heap[0].end <= s:",
        "        best = max(best, pop(heap).total)",
        "    push (e, best + p)",
        "while heap:",
        "    best = max(best, pop(heap).total)",
        "return best",
      ],
      code: `import heapq
def job_scheduling(start, end, profit):
    jobs = sorted(zip(start, end, profit))
    heap = []
    best = 0
    for s, e, p in jobs:
        while heap and heap[0][0] <= s:
            best = max(best, heapq.heappop(heap)[1])
        heapq.heappush(heap, (e, best + p))
    while heap:
        best = max(best, heapq.heappop(heap)[1])
    return best`,
      steps: [
        {
          title: "Sweep jobs in start order",
          body:
            "Sort by start time. The heap keeps unfinished candidate schedules keyed by their end time, so `heap[0]` always finishes first.\n\nBefore anything runs: `heap = []`, `best = 0`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              caption: "columns: start · end · profit",
            },
            { kind: "stack", label: "min-heap", items: [], topLabel: "heap[0]" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Job 0: push (3, 50)",
          body:
            "Job 0 is `(1, 3, 50)`. The while asks whether `heap[0].end ≤ s` - the heap is empty, so nothing pops. Push `(end, best + profit) = (3, 0 + 50)`.\n\n`best` stays 0: nothing has finished yet.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "50", result: "50" },
            { kind: "stack", label: "min-heap", items: [{ value: "end 3 · total 50", state: "active" }], topLabel: "heap[0]" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Job 1: 3 > 2, no pop",
          body:
            "Job 1 is `(2, 4, 10)`. Compare the earliest end with the new start: `3 > 2` - no schedule is finished, so the while body is skipped.\n\nPush `(4, 0 + 10 = 10)`. The heap now holds two candidates.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "vars", items: [{ name: "heap[0].end", value: "3" }, { name: "s", value: "2" }, { name: "3 > 2", value: "keep waiting", state: "muted" }] },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10" },
            { kind: "stack", label: "min-heap", items: [{ value: "end 4 · total 10", state: "active" }, { value: "end 3 · total 50" }], topLabel: "heap[0]" },
          ],
        },
        {
          title: "Job 2: pop 50 → best = 50",
          body:
            "Job 2 is `(3, 5, 40)`. Now `heap[0].end = 3 ≤ 3`, so that schedule is finished: pop `(3, 50)` and `best = max(0, 50) = 50`.\n\nThe next end is 4 > 3, so the while stops there.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "vars", items: [{ name: "popped", value: "50" }, { name: "best", value: "max(0, 50) = 50", state: "found" }, { name: "next end", value: "4" }] },
            { kind: "stack", label: "min-heap", items: [{ value: "end 4 · total 10", state: "active" }], topLabel: "heap[0]" },
          ],
        },
        {
          title: "Push (5, 50 + 40 = 90)",
          body:
            "With `best = 50`, taking job 2 would reach `50 + 40 = 90`. Push `(5, 90)`.\n\nThe heap now has `(4, 10)` on top and `(5, 90)` below it.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "calc", left: "50", op: "+", right: "40", result: "90" },
            { kind: "stack", label: "min-heap", items: [{ value: "end 5 · total 90", state: "active" }, { value: "end 4 · total 10" }], topLabel: "heap[0]" },
            { kind: "vars", items: [{ name: "best", value: "50" }] },
          ],
        },
        {
          title: "Job 3: 4 > 3, push 120",
          body:
            "Job 3 is `(3, 6, 70)`. The earliest end 4 is greater than 3, so nothing pops. Push `(6, 50 + 70 = 120)`.\n\nThree candidates are alive: ends 4, 5 and 6.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              states: { "3,0": "active", "3,1": "active", "3,2": "active" },
            },
            { kind: "calc", left: "50", op: "+", right: "70", result: "120" },
            { kind: "stack", label: "min-heap", items: [{ value: "end 6 · total 120", state: "active" }, { value: "end 5 · total 90" }, { value: "end 4 · total 10" }], topLabel: "heap[0]" },
            { kind: "vars", items: [{ name: "best", value: "50" }] },
          ],
        },
        {
          title: "Drain: max(50, 10, 90, 120)",
          body:
            "No jobs left, so every schedule pops out in end order: `max(50, 10) = 50`, then `max(50, 90) = 90`, then `max(90, 120) = 120`.\n\n`best` ends at 120.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "min-heap", items: [], topLabel: "heap[0]" },
            { kind: "vars", items: [{ name: "best", value: "120", state: "found" }] },
          ],
        },
        {
          title: "Return 120",
          body:
            "The best schedule is jobs 0 and 3: `50 + 70 = 120`.\n\nEvery job is pushed and popped once, and each heap operation is O(log n) - O(n log n) overall.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "jobs",
              rows: [
                [1, 3, 50],
                [2, 4, 10],
                [3, 5, 40],
                [3, 6, 70],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "3,0": "found", "3,1": "found", "3,2": "found" },
              caption: "chosen: jobs 0 and 3",
            },
            { kind: "answer", label: "return", value: "120", sub: "jobs 0 + 3 · O(n log n)" },
          ],
        },
      ],
    },
  ],
};
