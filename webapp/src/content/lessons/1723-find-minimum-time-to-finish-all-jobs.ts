import type { Lesson } from "../../lib/types";

export const findMinimumTimeToFinishAllJobs: Lesson = {
  question: 1723,
  statement:
    "You are given `jobs`, where `jobs[i]` is the time needed to finish job `i`, and `k` workers. Assign every job to exactly one worker - a worker's working time is the sum of the jobs they get. Return the minimum possible value of the **maximum** working time over all workers.",
  example: {
    input: "jobs = [3, 2, 3], k = 3",
    output: "3",
    explanation:
      "One job per worker gives loads 3, 2 and 3 - a maximum of 3. Nothing can beat 3, because whoever takes the job of length 3 already works for 3 units.",
  },
  tags: ["Array", "Backtracking", "Binary Search"],
  approaches: [
    {
      id: "plain-backtracking",
      name: "Plain backtracking",
      tagline: "Hand each job to every worker in turn, score every full assignment, and undo on the way back.",
      time: "O(kⁿ)",
      space: "O(n + k)",
      pseudocode: [
        "workers = [0] * k",
        "best = sum(jobs)",
        "dfs(i):                        # place jobs[i]",
        "    if i == len(jobs):",
        "        best = min(best, max(workers))",
        "        return",
        "    for w in range(k):",
        "        workers[w] += jobs[i]",
        "        dfs(i + 1)",
        "        workers[w] -= jobs[i]   # undo",
        "dfs(0)",
        "return best",
      ],
      code: `def minimum_time(jobs, k):
    workers = [0] * k
    best = [sum(jobs)]

    def dfs(i):
        if i == len(jobs):                    # every job placed
            best[0] = min(best[0], max(workers))
            return
        for w in range(k):
            workers[w] += jobs[i]
            dfs(i + 1)
            workers[w] -= jobs[i]             # undo

    dfs(0)
    return best[0]`,
      steps: [
        {
          title: "Every job, every worker",
          body:
            "An assignment is a choice of worker for each job, so the search tree has `kⁿ = 3³ = 27` leaves. Start with idle workers, `workers = [0, 0, 0]`, and the crude bound `best = 3 + 2 + 3 = 8` (one worker does everything).\n\n`dfs(i)` places job `i`, recurses, then undoes the placement so the next worker can be tried.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "jobs",
              values: [3, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "workers",
              items: [
                { name: "worker 0", value: "0" },
                { name: "worker 1", value: "0" },
                { name: "worker 2", value: "0" },
                { name: "best", value: "8", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Job 3 → worker 0",
          body:
            "`i = 0` and the loop starts at `w = 0`: the first job (3) goes to worker 0, so `workers = [3, 0, 0]`.\n\nThe choice is only recorded, not judged - `dfs(1)` now places the next job.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "jobs",
              values: [3, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "workers",
              items: [
                { name: "worker 0", value: "3", state: "active" },
                { name: "worker 1", value: "0" },
                { name: "worker 2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Job 2 → worker 0 too",
          body:
            "The next level again tries worker 0 first: `workers = [5, 0, 0]`.\n\nNothing forbids piling jobs onto one worker - it just makes that worker's load larger.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "jobs",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              label: "workers",
              items: [
                { name: "worker 0", value: "5", state: "active" },
                { name: "worker 1", value: "0" },
                { name: "worker 2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Job 3 → worker 0: score 8",
          body:
            "The last job lands on worker 0 as well: `workers = [8, 0, 0]`. Every job is placed, so the leaf is scored: `max(8, 0, 0) = 8`, and `best` stays 8.\n\nThe recursion is four frames deep - `dfs(0)` down to the leaf call `dfs(3)`. The leaf returns and the last placement is undone.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "i = 3 · leaf", state: "active" },
                { name: "dfs(2)", args: "i = 2", state: "waiting" },
                { name: "dfs(1)", args: "i = 1", state: "waiting" },
                { name: "dfs(0)", args: "i = 0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              label: "workers",
              items: [
                { name: "worker 0", value: "8", state: "active" },
                { name: "worker 1", value: "0" },
                { name: "worker 2", value: "0" },
                { name: "best", value: "8", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Undo, try worker 1: score 5",
          body:
            "Back at the last level the loop moves to worker 1: `workers = [5, 3, 0]`. This leaf scores `max(5, 3, 0) = 5`, so `best` improves to 5.\n\nWorker 2 is tried next - `[5, 0, 3]` also scores 5. The whole branch is then exhausted and the search backs up.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              label: "workers",
              items: [
                { name: "worker 0", value: "5" },
                { name: "worker 1", value: "3", state: "active" },
                { name: "worker 2", value: "0" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Back up and switch workers",
          body:
            "The search undoes the last placement and retries the middle job on worker 1: `workers = [3, 2, 0]`.\n\nThis is the undo in action - `workers[0]` dropped from 5 back to 3 before the next worker was tried.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "jobs",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              label: "workers",
              items: [
                { name: "worker 0", value: "3", state: "muted" },
                { name: "worker 1", value: "2", state: "active" },
                { name: "worker 2", value: "0" },
                { name: "best", value: "5", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The winning leaf: [3, 2, 3]",
          body:
            "Many leaves later the assignment that spreads the jobs out appears: `[3, 2, 3]`. It scores `max(3, 2, 3) = 3`, a new best.\n\nAnd 3 is a lower bound: whoever takes the job of length 3 works at least 3. No later leaf can improve it - yet plain backtracking keeps visiting the rest.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              label: "workers",
              items: [
                { name: "worker 0", value: "3", state: "found" },
                { name: "worker 1", value: "2", state: "found" },
                { name: "worker 2", value: "3", state: "found" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "All 27 assignments were considered and the smallest maximum load was 3. Return it.\n\nThe search never used the fact that 3 was already provably optimal - the next two approaches fix exactly that.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "smallest possible maximum load · O(kⁿ) leaves" },
          ],
        },
      ],
    },
    {
      id: "branch-and-bound",
      name: "Backtracking + pruning",
      tagline: "Same search, but sorted big-first and cut whenever a branch cannot beat the best answer found so far.",
      time: "O(kⁿ) worst case, far less in practice",
      space: "O(n + k)",
      pseudocode: [
        "jobs.sort(reverse=True)",
        "loads = [0] * k",
        "best = sum(jobs)",
        "dfs(i):",
        "    if i == len(jobs):",
        "        best = min(best, max(loads))",
        "        return",
        "    for b in range(k):",
        "        if loads[b] + jobs[i] <= best:",
        "            loads[b] += jobs[i]",
        "            dfs(i + 1)",
        "            loads[b] -= jobs[i]",
        "        if loads[b] == 0: break   # empty bins are identical",
        "dfs(0)",
        "return best",
      ],
      code: `def minimum_time(jobs, k):
    jobs.sort(reverse=True)
    loads = [0] * k
    best = [sum(jobs)]

    def dfs(i):
        if i == len(jobs):
            best[0] = min(best[0], max(loads))
            return
        for b in range(k):
            if loads[b] + jobs[i] <= best[0]:
                loads[b] += jobs[i]
                dfs(i + 1)
                loads[b] -= jobs[i]
            if loads[b] == 0:
                break

    dfs(0)
    return best[0]`,
      steps: [
        {
          title: "Sort the longest jobs first",
          body:
            "The same search is much cheaper if the biggest jobs are placed first: `jobs = [3, 3, 2]`. A big job makes a load big quickly, so hopeless branches are detected earlier.\n\n`best` still starts at `sum(jobs) = 8`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "jobs (sorted)",
              values: [3, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "loads",
              items: [
                { name: "worker 0", value: "0" },
                { name: "worker 1", value: "0" },
                { name: "worker 2", value: "0" },
                { name: "best", value: "8", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Job 3 → worker 0",
          body: "Place the first 3 on worker 0: `loads = [3, 0, 0]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "jobs (sorted)",
              values: [3, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "loads",
              items: [
                { name: "worker 0", value: "3", state: "active" },
                { name: "worker 1", value: "0" },
                { name: "worker 2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Bound check: 3 + 3 ≤ 8",
          body:
            "The second 3 is about to go on worker 0. Before placing it, check the bound: `loads[0] + 3 = 6 ≤ best = 8`, so this branch can still beat the best.\n\nHad the sum exceeded `best`, the entire subtree would be skipped - nothing inside it could improve the answer.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "loads[0] + jobs[1]",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "too-small",
              verdictText: "6 ≤ best 8 → keep going",
            },
            {
              kind: "vars",
              label: "loads",
              items: [
                { name: "worker 0", value: "6", state: "active" },
                { name: "worker 1", value: "0" },
                { name: "worker 2", value: "0" },
                { name: "best", value: "8", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Leaf [8, 0, 0] → best 8",
          body: "The last job goes to worker 0: `[8, 0, 0]`, score 8. `best` is unchanged.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "loads",
              items: [
                { name: "worker 0", value: "8", state: "active" },
                { name: "worker 1", value: "0" },
                { name: "worker 2", value: "0" },
                { name: "best", value: "8", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Worker 1: score 6 → best 6",
          body:
            "Now the last job goes to worker 1 instead: `[6, 2, 0]`, score `max(6, 2, 0) = 6` - `best` drops to 6.\n\nEvery later leaf is now compared against 6, so branches that would end above 6 are cut early.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "loads",
              items: [
                { name: "worker 0", value: "6", state: "active" },
                { name: "worker 1", value: "2", state: "active" },
                { name: "worker 2", value: "0" },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Empty bin → break",
          body:
            "After the undo, worker 1 is empty again, so the loop **breaks**: putting the job on worker 2 instead would be the same experiment with two empty workers renamed.\n\nThis is the `if loads[b] == 0: break` line - it collapses huge symmetric parts of the tree.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              label: "loads",
              items: [
                { name: "worker 0", value: "6" },
                { name: "worker 1", value: "0", state: "muted" },
                { name: "worker 2", value: "0", state: "muted" },
                { name: "break", value: "yes", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Back up, then [3, 3, 0]",
          body:
            "Undo the middle job from worker 0 and give it to worker 1: `loads = [3, 3, 0]`.\n\nThe first two jobs are now on different workers - the balanced shape that can actually reach 3.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              label: "loads",
              items: [
                { name: "worker 0", value: "3", state: "muted" },
                { name: "worker 1", value: "3", state: "active" },
                { name: "worker 2", value: "0" },
                { name: "best", value: "6", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Three leaves: 5, 5, then 3",
          body:
            "The last job visits each worker: `[5, 3, 0]` scores 5, `[3, 5, 0]` scores 5, and `[3, 3, 2]` scores `max(3, 3, 2) = 3` - `best` becomes 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "loads",
              items: [
                { name: "worker 0", value: "3", state: "found" },
                { name: "worker 1", value: "3", state: "found" },
                { name: "worker 2", value: "2", state: "found" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The search collapses",
          body:
            "With `best = 3`, every remaining branch is cut: each undo leaves an empty bin behind, and the break rule ends the loops level after level.\n\nOnly **5 leaves** were scored instead of 27 - the same answer, a tiny fraction of the work.",
          pseudoLine: 13,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why the bound is safe",
            text: "Loads only grow during a descent, so if loads[b] + jobs[i] already exceeds best, every assignment below it scores at least that much - none can improve best.",
          },
          visual: [
            {
              kind: "vars",
              label: "loads",
              items: [
                { name: "worker 0", value: "0", state: "muted" },
                { name: "worker 1", value: "0", state: "muted" },
                { name: "worker 2", value: "0", state: "muted" },
                { name: "leaves scored", value: "5 / 27", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body: "The best maximum load found is 3 - and it is optimal, since no worker can beat the longest job. Return 3.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "pruned backtracking · 5 of 27 leaves" },
          ],
        },
      ],
    },
    {
      id: "binary-search-packing",
      name: "Binary search + bin packing",
      tagline: "The answer is monotone: if k workers finish within T, they finish within any larger T. Binary search T and test it by packing.",
      time: "O(log(sum) · kⁿ) worst case, fast in practice",
      space: "O(n + k)",
      pseudocode: [
        "can_pack(cap):",
        "    place(i, loads):            # put jobs[i] in one bin",
        "        if i == len(jobs): return True",
        "        for b in range(k):",
        "            if loads[b] + jobs[i] <= cap:",
        "                loads[b] += jobs[i]",
        "                if place(i + 1): return True",
        "                loads[b] -= jobs[i]",
        "            if loads[b] == 0: break",
        "        return False",
        "    return place(0, [0] * k)",
        "left, right = max(jobs), sum(jobs)",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    if can_pack(mid):",
        "        right = mid - 1         # feasible → try smaller",
        "    else:",
        "        left = mid + 1          # infeasible → need bigger",
        "return left",
      ],
      code: `def minimum_time(jobs, k):
    jobs.sort(reverse=True)

    def can_pack(i, cap, loads):
        if i == len(jobs):
            return True
        for b in range(k):
            if loads[b] + jobs[i] <= cap:
                loads[b] += jobs[i]
                if can_pack(i + 1, cap, loads):
                    return True
                loads[b] -= jobs[i]
            if loads[b] == 0:              # empty bins are identical
                break
        return False

    left, right = max(jobs), sum(jobs)
    while left <= right:
        mid = (left + right) // 2
        if can_pack(0, mid, [0] * k):
            right = mid - 1
        else:
            left = mid + 1
    return left`,
      steps: [
        {
          title: "The answer is bracketed",
          body:
            "Ask instead: can k workers finish within `cap`? If yes for `cap`, it is yes for every larger cap - so the answer can be binary searched.\n\nThe smallest possible cap is `max(jobs) = 3` (the longest job), the largest is `sum(jobs) = 8`. So `left = 3`, `right = 8`.",
          pseudoLine: 12,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why monotone",
            text: "A packing that fits in capacity T also fits in any capacity above T - the same assignment stays valid. Feasibility is a step function of T.",
          },
          visual: [
            {
              kind: "array",
              label: "jobs (sorted)",
              values: [3, 3, 2],
            },
            {
              kind: "vars",
              items: [
                { name: "left = max", value: "3" },
                { name: "right = sum", value: "8", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mid = (3 + 8) // 2 = 5",
          body: "First guess: can 3 workers finish within 5? Compute the midpoint and test it.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              left: "(3 + 8)",
              op: "//",
              right: "2",
              result: "5",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "mid", value: "5", state: "active" },
                { name: "right", value: "8", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pack into capacity 5",
          body:
            "Place the jobs one by one: 3 → bin 0 `[3, 0, 0]`; the next 3 does not fit (`3 + 3 = 6 > 5`) → bin 1 `[3, 3, 0]`; the 2 fits back in bin 0 (`3 + 2 = 5 ≤ 5`) → `[5, 3, 0]`.\n\nAll jobs placed → `can_pack(5) = True`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "jobs (sorted)",
              values: [3, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "vars",
              label: "bins (cap 5)",
              items: [
                { name: "bin 0", value: "5", state: "found" },
                { name: "bin 1", value: "3", state: "found" },
                { name: "bin 2", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Feasible → right = 4",
          body:
            "Capacity 5 works, so the answer is at most 5. Move the upper bound down: `right = mid - 1 = 4`.\n\nWe are now searching `[3, 4]`.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "4", state: "active" },
                { name: "can_pack(5)", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = (3 + 4) // 2 = 3",
          body: "Next guess: capacity 3. This is the tightest interesting case - every worker can carry at most one job.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              left: "(3 + 4)",
              op: "//",
              right: "2",
              result: "3",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "mid", value: "3", state: "active" },
                { name: "right", value: "4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pack into capacity 3",
          body:
            "3 → bin 0; the next 3 does not fit (`6 > 3`) → bin 1; the 2 does not fit either bin (`3 + 2 = 5 > 3` both times) → bin 2. Final bins `[3, 3, 2]`.\n\nEvery job placed → `can_pack(3) = True`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "jobs (sorted)",
              values: [3, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "vars",
              label: "bins (cap 3)",
              items: [
                { name: "bin 0", value: "3", state: "found" },
                { name: "bin 1", value: "3", state: "found" },
                { name: "bin 2", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Feasible → right = 2, loop ends",
          body:
            "Capacity 3 works too, so `right = 2`. Now `left = 3 > right = 2`: the window is empty and the loop stops.\n\n`left` is the smallest capacity that worked - the answer.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "3", state: "active" },
                { name: "right", value: "2", state: "muted" },
                { name: "left > right", value: "stop", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Three workers can finish in 3 units (one job each), and nothing smaller is possible because of the longest job. Return 3.\n\nEach feasibility check is a backtracking packing, but the binary search cuts the number of checks to `log(sum)`.",
          pseudoLine: 19,
          codeLine: 24,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "smallest feasible capacity · binary search over [3, 8]" },
          ],
        },
      ],
    },
  ],
};
