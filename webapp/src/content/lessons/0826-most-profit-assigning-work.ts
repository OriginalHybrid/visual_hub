import type { Lesson } from "../../lib/types";

export const mostProfitAssigningWork: Lesson = {
  question: 826,
  statement:
    "You have `n` jobs, where job `i` has `difficulty[i]` and pays `profit[i]`, and `m` workers whose abilities are `worker[j]`. A worker can finish any job whose difficulty is at most their ability and earns that job's profit. Each worker takes at most one job, but several workers may do the same job. Return the maximum total profit all workers can earn.",
  example: {
    input: "difficulty = [2,4,6,8,10], profit = [10,20,30,40,50], worker = [4,5,6,7]",
    output: "100",
    explanation:
      "Ability 4 and 5 can only reach the difficulty-4 job (profit 20); ability 6 and 7 reach the difficulty-6 job (profit 30). 20 + 20 + 30 + 30 = 100.",
  },
  tags: ["Array", "Sorting", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every worker, scan all jobs and keep the best profit they can reach.",
      time: "O(n·m)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for ability in worker:",
        "    best = 0",
        "    for d, p in zip(difficulty, profit):",
        "        if d <= ability and p > best:",
        "            best = p",
        "    total += best",
        "return total",
      ],
      code: `def max_profit_assignment(difficulty, profit, worker):
    total = 0
    for ability in worker:
        best = 0
        for d, p in zip(difficulty, profit):
            if d <= ability and p > best:
                best = p
        total += best
    return total`,
      steps: [
        {
          title: "Worker 4 scans every job",
          body:
            "Each worker is independent: they simply take the best-paying job they can handle. The literal solution rescans the whole job list for every worker.\n\nStart with `ability = 4` and `best = 0` - no job considered yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "difficulty",
              values: [2, 4, 6, 8, 10],
            },
            {
              kind: "array",
              label: "profit",
              values: [10, 20, 30, 40, 50],
            },
            {
              kind: "vars",
              items: [
                { name: "ability", value: "4" },
                { name: "best", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Job 0: 2 ≤ 4 and 10 > 0 → best = 10",
          body:
            "Check the two halves of the condition in order. Is the job doable? `2 <= 4` yes. Does it beat the current best? `10 > 0` yes.\n\nSo `best` becomes 10.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "difficulty",
              values: [2, 4, 6, 8, 10],
              states: { 0: "active" },
              pointers: [{ name: "job", index: 0 }],
            },
            {
              kind: "array",
              label: "profit",
              values: [10, 20, 30, 40, 50],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "d ≤ ability", value: "2 ≤ 4 → yes", state: "found" },
                { name: "p > best", value: "10 > 0 → yes", state: "found" },
                { name: "best", value: "10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Job 1: 4 ≤ 4 and 20 > 10 → best = 20",
          body:
            "The second job is still doable (`4 <= 4`) and pays more (`20 > 10`), so `best` rises to 20. The first job is now dominated - it can never be chosen again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "difficulty",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "job", index: 1 }],
            },
            {
              kind: "array",
              label: "profit",
              values: [10, 20, 30, 40, 50],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "d ≤ ability", value: "4 ≤ 4 → yes", state: "found" },
                { name: "p > best", value: "20 > 10 → yes", state: "found" },
                { name: "best", value: "20", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Job 2: 6 ≤ 4? No → skip",
          body:
            "The difficulty 6 is beyond this worker's ability, so the profit is never even compared. `best` stays 20.\n\nJobs 3 and 4 (difficulty 8, 10) fail the same way.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "difficulty",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "out", 4: "out" },
              pointers: [{ name: "job", index: 2 }],
            },
            {
              kind: "array",
              label: "profit",
              values: [10, 20, 30, 40, 50],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "out", 4: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "6 ≤ 4", value: "no → skip", state: "muted" },
                { name: "best", value: "20" },
              ],
            },
          ],
        },
        {
          title: "Add the best: total = 0 + 20",
          body:
            "The scan is over: this worker earns 20. Add it to the running total: `0 + 20 = 20`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "difficulty",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "out", 4: "out" },
            },
            { kind: "calc", label: "total += best", left: "0", op: "+", right: "20", result: "20" },
          ],
        },
        {
          title: "Ability 5: rescan, best stays 20 → total 40",
          body:
            "The next worker has ability 5. The whole job list is scanned again: 10 and 20 do not beat 20, and 6 is still too hard. So `best = 20` and `20 + 20 = 40`.\n\nThis rescan is the waste: each worker repeats work the previous one already did.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "difficulty",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "out", 4: "out" },
              pointers: [{ name: "job", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ability", value: "5" },
                { name: "best", value: "20" },
                { name: "total", value: "40", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Ability 6: job 2 fits → best = 30",
          body:
            "Now `6 <= 6` is finally true, and `30 > 20`, so `best` becomes 30. Jobs 3 and 4 (8, 10) are still out of reach.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "difficulty",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "out", 4: "out" },
              pointers: [{ name: "job", index: 2 }],
            },
            {
              kind: "array",
              label: "profit",
              values: [10, 20, 30, 40, 50],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "out", 4: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "6 ≤ 6", value: "yes", state: "found" },
                { name: "30 > 20", value: "yes", state: "found" },
                { name: "best", value: "30", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add it: total = 40 + 30 = 70",
          body: "The total grows to 70.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "total += best", left: "40", op: "+", right: "30", result: "70" },
            { kind: "vars", items: [{ name: "total", value: "70", state: "found" }] },
          ],
        },
        {
          title: "Ability 7: nothing new → total 100",
          body:
            "Worker 7 cannot reach the difficulty-8 job, so `best` stays 30 and `70 + 30 = 100`. All workers are done.\n\nCorrect, but m workers each scan n jobs: O(n·m).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "difficulty",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "out" },
              pointers: [{ name: "job", index: 3 }],
            },
            { kind: "calc", label: "total += best", left: "70", op: "+", right: "30", result: "100" },
          ],
        },
        {
          title: "Return 100",
          body: "Every worker took the best job they could reach; the total is 100.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "100", sub: "20 + 20 + 30 + 30" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort jobs and workers, then walk both once: jobs only ever become available.",
      time: "O(n log n + m log m)",
      space: "O(n)",
      pseudocode: [
        "jobs = sorted(zip(difficulty, profit))",
        "worker.sort()",
        "total, i, best = 0, 0, 0",
        "for ability in worker:",
        "    while i < len(jobs) and jobs[i].difficulty <= ability:",
        "        best = max(best, jobs[i].profit)",
        "        i += 1",
        "    total += best",
        "return total",
      ],
      code: `def max_profit_assignment(difficulty, profit, worker):
    jobs = sorted(zip(difficulty, profit))
    worker.sort()
    total, i, best = 0, 0, 0
    for ability in worker:
        while i < len(jobs) and jobs[i][0] <= ability:
            best = max(best, jobs[i][1])
            i += 1
        total += best
    return total`,
      steps: [
        {
          title: "Sort jobs by difficulty, workers by ability",
          body:
            "Once both lists are sorted, a stronger worker can only add jobs, never lose them. So a single pointer `i` can walk the jobs forward and never come back.\n\n`best` is the best profit among all jobs seen so far - exactly the answer for the current worker.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "difficulty (sorted)",
              values: [2, 4, 6, 8, 10],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "bars",
              label: "profit",
              values: [10, 20, 30, 40, 50],
              caption: "profit of each job, in the same sorted order",
            },
            {
              kind: "vars",
              items: [
                { name: "ability", value: "4" },
                { name: "best", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Ability 4: job (2,10) is doable → best = 10",
          body:
            "The while condition is `2 <= 4` - true. This job is now available to every worker we will ever see, so fold its profit in: `best = max(0, 10) = 10`.\n\nThen advance: `i = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "difficulty (sorted)",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "4",
              result: "true",
              verdict: "match",
              verdictText: "job is doable",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "max(0, 10) = 10", state: "new" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Next job (4,20): 4 ≤ 4 → best = 20",
          body:
            "Another doable job, and a bigger profit: `best = max(10, 20) = 20`, `i = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "difficulty (sorted)",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "4",
              result: "true",
              verdict: "match",
              verdictText: "job is doable",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "max(10, 20) = 20", state: "new" },
                { name: "i", value: "2" },
              ],
            },
          ],
        },
        {
          title: "(6,30): 6 ≤ 4? No → the while stops",
          body:
            "Difficulty 6 is beyond ability 4, so the loop stops with `i = 2` **unchanged**. That is the whole trick: the job is not discarded, it waits for a stronger worker.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "difficulty (sorted)",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "6",
              op: "≤",
              right: "4",
              result: "false",
              verdict: "too-big",
              verdictText: "difficulty 6 > ability 4",
            },
            { kind: "vars", items: [{ name: "best", value: "20" }] },
          ],
        },
        {
          title: "Pay this worker: total = 0 + 20",
          body: "With no more jobs to add, the worker takes the best available one: `total += best` → 20.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "total += best", left: "0", op: "+", right: "20", result: "20" },
            { kind: "vars", items: [{ name: "total", value: "20", state: "found" }] },
          ],
        },
        {
          title: "Ability 5: 6 ≤ 5 still false → total 40",
          body:
            "The next worker is only slightly stronger. `6 <= 5` fails, so nothing new is added - `best` is 20 and `20 + 20 = 40`.\n\nNotice the job at `i = 2` was checked but not skipped: it is still the next candidate.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "difficulty (sorted)",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "6",
              op: "≤",
              right: "5",
              result: "false",
              verdict: "too-big",
              verdictText: "no new job",
            },
            { kind: "vars", items: [{ name: "total", value: "20 + 20 = 40", state: "new" }] },
          ],
        },
        {
          title: "Ability 6: (6,30) finally fits → best = 30",
          body: "Now `6 <= 6` passes, so the waiting job is added: `best = max(20, 30) = 30`, `i = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "difficulty (sorted)",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "6",
              op: "≤",
              right: "6",
              result: "true",
              verdict: "match",
              verdictText: "job is doable",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "max(20, 30) = 30", state: "new" },
                { name: "i", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pay: total = 40 + 30 = 70",
          body:
            "The worker with ability 6 takes the 30-profit job. Jobs are not consumed, so the same job can be taken again by a stronger worker later.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "total += best", left: "40", op: "+", right: "30", result: "70" },
            { kind: "vars", items: [{ name: "total", value: "70", state: "found" }] },
          ],
        },
        {
          title: "Ability 7: (8,40) too hard → total 100",
          body:
            "`8 <= 7` fails, so `best` stays 30 and `70 + 30 = 100`. Every job and worker was visited once - O(n log n + m log m) in total, dominated by the sorts.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "difficulty (sorted)",
              values: [2, 4, 6, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "total += best", left: "70", op: "+", right: "30", result: "100" },
          ],
        },
        {
          title: "Return 100",
          body: "Each worker got the best profit reachable at their ability; the pointer never moved backwards.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "100", sub: "one pass after sorting" }],
        },
      ],
    },
    {
      id: "prefix-max-bisect",
      name: "Prefix max + binary search",
      tagline: "Precompute the best profit per difficulty, then answer each worker with one bisect.",
      time: "O(n log n + m log n)",
      space: "O(n)",
      pseudocode: [
        "jobs = sorted(zip(difficulty, profit))",
        "diffs = [d for d, _ in jobs]",
        "best_up_to = running max of profits",
        "total = 0",
        "for ability in worker:",
        "    k = bisect_right(diffs, ability)   # jobs that fit",
        "    if k > 0: total += best_up_to[k - 1]",
        "return total",
      ],
      code: `from bisect import bisect_right
def max_profit_assignment(difficulty, profit, worker):
    jobs = sorted(zip(difficulty, profit))
    diffs = [d for d, _ in jobs]
    best_up_to = []
    best = 0
    for _, p in jobs:
        best = max(best, p)
        best_up_to.append(best)
    total = 0
    for ability in worker:
        k = bisect_right(diffs, ability)
        if k > 0:
            total += best_up_to[k - 1]
    return total`,
      steps: [
        {
          title: "Running max of profit per difficulty",
          body:
            "Sort the jobs, then sweep them once: `best_up_to[t]` is the best profit among the first `t + 1` jobs (the easiest ones). Any worker who can do job `t` can do all earlier jobs too, so this single table answers everyone.\n\nHere every job pays more than the previous one, so the table is just the profits. With `profit = [10, 5, 30]` it would be `[10, 10, 30]` - a running max never goes down.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "diffs (sorted difficulty)",
              values: [2, 4, 6, 8, 10],
            },
            {
              kind: "hash",
              label: "best_up_to (by difficulty)",
              entries: [
                { key: "≤ 2", value: "10", state: "new" },
                { key: "≤ 4", value: "20", state: "new" },
                { key: "≤ 6", value: "30", state: "new" },
                { key: "≤ 8", value: "40", state: "new" },
                { key: "≤ 10", value: "50", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Ability 4: bisect finds k = 2",
          body:
            "`bisect_right(diffs, 4)` returns the insertion point: how many jobs have difficulty `<= 4`. It lands after the 4, at index `k = 2` - the first job that is too hard.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "diffs",
              values: [2, 4, 6, 8, 10],
              states: { 0: "found", 1: "found", 2: "compare", 3: "muted", 4: "muted" },
              pointers: [{ name: "k", index: 2, tone: "mint" }],
              caption: "k = 2 jobs are within ability 4",
            },
            { kind: "vars", items: [{ name: "ability", value: "4" }, { name: "k", value: "2", state: "active" }] },
          ],
        },
        {
          title: "k = 2 → best_up_to[1] = 20 → total 20",
          body:
            "Index `k - 1 = 1` is the hardest job the worker can do, and `best_up_to` already holds the best profit up to there: 20.\n\n`total += 20` → 20.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "best_up_to",
              entries: [
                { key: "≤ 2", value: "10", state: "muted" },
                { key: "≤ 4", value: "20", state: "found" },
                { key: "≤ 6", value: "30", state: "muted" },
                { key: "≤ 8", value: "40", state: "muted" },
                { key: "≤ 10", value: "50", state: "muted" },
              ],
            },
            { kind: "calc", label: "total += best_up_to[k-1]", left: "0", op: "+", right: "20", result: "20" },
          ],
        },
        {
          title: "Ability 5: 5 < 6, so k is still 2",
          body:
            "The bisect does not care that 5 is not an element - it just finds where 5 would be inserted: still between 4 and 6. `k = 2` again.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "diffs",
              values: [2, 4, 6, 8, 10],
              states: { 0: "found", 1: "found", 2: "compare", 3: "muted", 4: "muted" },
              pointers: [{ name: "k", index: 2, tone: "mint" }],
              caption: "5 sits between 4 and 6",
            },
            { kind: "vars", items: [{ name: "ability", value: "5" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "Look up 20 again → total 40",
          body: "Same index, same profit: `20 + 20 = 40`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "best_up_to",
              entries: [{ key: "≤ 4", value: "20", state: "found" }],
            },
            { kind: "calc", label: "total += best_up_to[k-1]", left: "20", op: "+", right: "20", result: "40" },
          ],
        },
        {
          title: "Ability 6: the boundary moves to k = 3",
          body: "Now 6 is itself an element, so `bisect_right` lands after it: `k = 3`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "diffs",
              values: [2, 4, 6, 8, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare", 4: "muted" },
              pointers: [{ name: "k", index: 3, tone: "mint" }],
              caption: "k = 3 jobs are within ability 6",
            },
            { kind: "vars", items: [{ name: "ability", value: "6" }, { name: "k", value: "3" }] },
          ],
        },
        {
          title: "best_up_to[2] = 30 → total 70",
          body: "`40 + 30 = 70`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "best_up_to",
              entries: [{ key: "≤ 6", value: "30", state: "found" }],
            },
            { kind: "calc", label: "total += best_up_to[k-1]", left: "40", op: "+", right: "30", result: "70" },
          ],
        },
        {
          title: "Ability 7: 7 < 8, so k stays 3",
          body:
            "One more worker, one more bisect: 7 would be inserted between 6 and 8, so `k = 3` and the first too-hard job is still difficulty 8.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "diffs",
              values: [2, 4, 6, 8, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare", 4: "muted" },
              pointers: [{ name: "k", index: 3, tone: "mint" }],
              caption: "k = 3 jobs are within ability 7",
            },
            { kind: "vars", items: [{ name: "ability", value: "7" }, { name: "k", value: "3" }] },
          ],
        },
        {
          title: "Look up 30 again → total 100",
          body:
            "`best_up_to[2] = 30`, so `70 + 30 = 100`.\n\nEach worker costs one binary search, O(log n) - and unlike the two-pointer version, the workers never need sorting.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "best_up_to",
              entries: [{ key: "≤ 6", value: "30", state: "found" }],
            },
            { kind: "calc", label: "total += best_up_to[k-1]", left: "70", op: "+", right: "30", result: "100" },
          ],
        },
        {
          title: "Return 100",
          body: "Same answer as the two-pointer version, but the workers never needed sorting.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "100", sub: "O(n log n + m log n)" },
          ],
        },
      ],
    },
  ],
};
