import type { Lesson } from "../../lib/types";

export const singleThreadedCPU: Lesson = {
  question: 1834,
  statement:
    "You have `n` tasks and one CPU. `tasks[i] = [enqueueTime, processingTime]` means task i becomes available at `enqueueTime` and needs `processingTime` to run. Whenever the CPU is free it picks the available task with the smallest processing time (ties: smallest index), and it idles when nothing is available. Return the order in which the tasks are processed.",
  example: {
    input: "tasks = [[1,2],[2,4],[3,2],[4,1]]",
    output: "[0,2,3,1]",
    explanation:
      "At time 1 only task 0 is ready, so it runs 1→3. At time 3 tasks 1 and 2 are ready; task 2 is shorter, so it runs 3→5. Task 3 runs 5→6, and task 1 finishes at 10.",
  },
  tags: ["Array", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "scan-every-round",
      name: "Scan for the shortest task",
      tagline: "The literal simulation: every round, look at all tasks and pick the available one with the smallest processing time.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "order, time = [], 0",
        "while len(order) < n:",
        "    best = -1",
        "    for i in range(n):",
        "        if done[i] or enqueue[i] > time: skip",
        "        if best == -1 or processing[i] < processing[best]:",
        "            best = i",
        "    if best == -1:",
        "        time = earliest enqueue of an undone task",
        "        continue",
        "    time += processing[best]",
        "    done[best] = True",
        "    order.append(best)",
        "return order",
      ],
      code: `def get_order(tasks):
    n = len(tasks)
    done = [False] * n
    order, time = [], 0
    while len(order) < n:
        best = -1
        for i in range(n):
            if done[i] or tasks[i][0] > time:
                continue
            if best == -1 or tasks[i][1] < tasks[best][1]:
                best = i
        if best == -1:
            time = min(t[0] for i, t in enumerate(tasks) if not done[i])
            continue
        time += tasks[best][1]
        done[best] = True
        order.append(best)
    return order`,
      steps: [
        {
          title: "Four tasks, one CPU, time = 0",
          body:
            "Each task is a pair: when it arrives and how long it runs. The CPU starts at time 0 with an empty `order`.\n\nNothing is sorted - we keep the tasks in index order and rescan the whole list every round.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [3, 2],
                [4, 1],
              ],
              caption: "row i = task i · columns: enqueue, processing",
            },
            {
              kind: "vars",
              items: [
                { name: "time", value: "0" },
                { name: "order", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Scan at time 0: nobody has arrived",
          body:
            "For each task compare its enqueue time with `time = 0`: 1, 2, 3 and 4 are all greater, so every task is skipped and `best` stays -1.\n\nNo candidate means the CPU cannot work yet.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [3, 2],
                [4, 1],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted", "2,0": "muted", "2,1": "muted", "3,0": "muted", "3,1": "muted" },
              caption: "every enqueue time is > 0",
            },
            {
              kind: "vars",
              items: [
                { name: "time", value: "0" },
                { name: "best", value: "-1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Idle → jump to the next arrival",
          body:
            "When `best == -1`, the CPU fast-forwards its clock to the earliest enqueue time among unfinished tasks: `time = 1`.\n\nJumping instead of ticking 0 → 1 → 2 … keeps the simulation fast when the gaps are large.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [3, 2],
                [4, 1],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "task 0 is the next to arrive",
            },
            {
              kind: "vars",
              items: [{ name: "time", value: "0 → 1", state: "active" }],
            },
          ],
        },
        {
          title: "Rescan at time 1: only task 0",
          body:
            "`continue` sends us back to the top of the while loop. Now task 0 has `enqueue = 1 <= 1`, so it is available; tasks 1-3 still are not.\n\nWith a single candidate, `best = 0` immediately - no comparison needed.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [3, 2],
                [4, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "muted", "1,1": "muted", "2,0": "muted", "2,1": "muted", "3,0": "muted", "3,1": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0", state: "new" },
                { name: "tasks[best]", value: "[1, 2]" },
              ],
            },
          ],
        },
        {
          title: "Run task 0: 1 + 2 = 3",
          body:
            "The CPU spends `processing = 2` units on task 0, so `time` becomes `1 + 2 = 3`, and 0 is appended to `order`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "time += processing", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [3, 2],
                [4, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "muted", "1,1": "muted", "2,0": "muted", "2,1": "muted", "3,0": "muted", "3,1": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "order", value: "[0]" },
                { name: "time", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Scan at time 3: tasks 1 and 2",
          body:
            "Both task 1 (`enqueue = 2`) and task 2 (`enqueue = 3`) have arrived. The scan compares their processing times: task 1 needs 4, task 2 needs 2.\n\n`2 < 4`, so `best` moves from 1 to 2.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [3, 2],
                [4, 1],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "compare", "1,1": "compare", "2,0": "active", "2,1": "active", "3,0": "muted", "3,1": "muted" },
            },
            { kind: "calc", label: "processing[i] < processing[best]", left: "2", op: "vs", right: "4", result: "2", verdictText: "task 2 is shorter → best = 2" },
          ],
        },
        {
          title: "Run task 2: 3 + 2 = 5",
          body:
            "Task 2 gets the CPU: `time = 3 + 2 = 5`, and `order` becomes `[0, 2]`.\n\nTask 1 stays waiting - it was available, but it was not the shortest.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [3, 2],
                [4, 1],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "compare", "1,1": "compare", "2,0": "found", "2,1": "found", "3,0": "muted", "3,1": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "order", value: "[0, 2]" },
                { name: "time", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Scan at time 5: tasks 1 and 3",
          body:
            "Task 3 arrived at 4, so now tasks 1 (p = 4) and 3 (p = 1) compete.\n\n`1 < 4` → `best = 3`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [3, 2],
                [4, 1],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "compare", "1,1": "compare", "2,0": "out", "2,1": "out", "3,0": "active", "3,1": "active" },
            },
            { kind: "calc", left: "1", op: "vs", right: "4", result: "1", verdictText: "task 3 is shorter → best = 3" },
          ],
        },
        {
          title: "Run task 3: 5 + 1 = 6",
          body: "`time = 5 + 1 = 6` and `order = [0, 2, 3]`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "order", value: "[0, 2, 3]" },
                { name: "time", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Last task: 6 + 4 = 10",
          body:
            "Only task 1 is unfinished, so the scan has one candidate and runs it: `time = 6 + 4 = 10`, `order = [0, 2, 3, 1]`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "6", op: "+", right: "4", result: "10" },
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [3, 2],
                [4, 1],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "found", "1,1": "found", "2,0": "out", "2,1": "out", "3,0": "out", "3,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "order", value: "[0, 2, 3, 1]" },
                { name: "time", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Return [0, 2, 3, 1]",
          body:
            "`len(order) == n`, so the while loop ends and the processing order is returned.\n\nEvery round rescans all n tasks - with n = 100,000 that is about 10¹⁰ checks. The next approach uses a heap to make each pick O(log n).",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "tasks",
              rows: [
                [1, 2],
                [2, 4],
                [3, 2],
                [4, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,0": "found", "2,1": "found", "3,0": "found", "3,1": "found" },
            },
            { kind: "answer", label: "return", value: "[0, 2, 3, 1]", sub: "task order · O(n²) time" },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Sort + min-heap",
      tagline: "Sort by arrival, push everything that has arrived into a heap, and pop the shortest - idling only when the heap is empty.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "jobs = tasks sorted by enqueue time",
        "heap, order, time, i = [], [], jobs[0].enqueue, 0",
        "while i < len(jobs) or heap:",
        "    while next job has enqueued by time:",
        "        push (processing time, index) into heap",
        "    if heap is empty: time = next arrival; continue",
        "    p, j = pop the smallest from heap",
        "    time += p",
        "    order.append(j)",
        "return order",
      ],
      code: `import heapq

def get_order(tasks):
    jobs = sorted((t, p, i) for i, (t, p) in enumerate(tasks))
    heap, order, i, time = [], [], 0, jobs[0][0]
    while i < len(jobs) or heap:
        while i < len(jobs) and jobs[i][0] <= time:
            heapq.heappush(heap, (jobs[i][1], jobs[i][2]))
            i += 1
        if not heap:
            time = jobs[i][0]
            continue
        p, j = heapq.heappop(heap)
        time += p
        order.append(j)
    return order`,
      steps: [
        {
          title: "Sort the tasks by arrival",
          body:
            "A heap can only hand out what has already been pushed, so first sort the tasks by enqueue time while keeping their original index: `(1,2,#0), (2,4,#1), (3,2,#2), (4,1,#3)`.\n\n`i` walks this sorted list, and `time` starts at the first arrival, 1.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "jobs (sorted)",
              rows: [
                [1, 2, 0],
                [2, 4, 1],
                [3, 2, 2],
                [4, 1, 3],
              ],
              caption: "columns: enqueue · processing · original index",
            },
            {
              kind: "vars",
              items: [
                { name: "time", value: "1" },
                { name: "heap", value: "empty", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Push task 0 (p = 2)",
          body:
            "The inner while takes every job with `enqueue <= time`: task 0 arrives at 1. Push `(processing, index) = (2, 0)`.\n\n`i` advances to 1. The heap compares tuples, so the shortest processing time is always on top.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "jobs (sorted)",
              rows: [
                [1, 2, 0],
                [2, 4, 1],
                [3, 2, 2],
                [4, 1, 3],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            { kind: "hash", label: "min-heap (processing, task)", entries: [{ key: "p = 2", value: "task 0", state: "new" }] },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "Pop the smallest: (2, task 0)",
          body:
            "`heappop` removes the top - here the only entry - and returns `p = 2, j = 0`.\n\nThe heap is empty again; the task is ready to run.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "min-heap", entries: [], emptyHint: "empty" },
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Run it: 1 + 2 = 3",
          body: "`time += p` gives `1 + 2 = 3`, then task 0 is appended to `order`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "time", value: "3" },
                { name: "order", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "Push tasks 1 and 2 at time 3",
          body:
            "Now `enqueue <= 3` covers task 1 (arrives 2, p = 4) and task 2 (arrives 3, p = 2). Both are pushed and `i` becomes 3.\n\nThe heap holds `(2,#2), (4,#1)` - task 2 sits on top.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "jobs (sorted)",
              rows: [
                [1, 2, 0],
                [2, 4, 1],
                [3, 2, 2],
                [4, 1, 3],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out", "1,0": "found", "1,1": "found", "1,2": "found", "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "hash",
              label: "min-heap",
              entries: [
                { key: "p = 2", value: "task 2", state: "active" },
                { key: "p = 4", value: "task 1" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "3" }] },
          ],
        },
        {
          title: "Pop the shortest: (2, task 2)",
          body:
            "The heap top is `(2, task 2)`, so it is popped - even though task 1 has been waiting longer. The CPU only cares about the shortest processing time.\n\n`2 < 4`, so task 2 wins.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "vs", right: "4", result: "2", verdictText: "task 2 pops first" },
            { kind: "hash", label: "min-heap after pop", entries: [{ key: "p = 4", value: "task 1", state: "muted" }] },
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "j", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Run task 2: 3 + 2 = 5",
          body: "`time = 3 + 2 = 5` and `order = [0, 2]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "time", value: "5" },
                { name: "order", value: "[0, 2]" },
              ],
            },
          ],
        },
        {
          title: "Push task 3 (p = 1) at time 5",
          body:
            "Task 3 arrived at 4, so it is pushed now: `(1, 3)`. It sifts to the top - a 1-unit task is the best thing the CPU could do.\n\n`i = 4`: every task has been pushed.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "jobs (sorted)",
              rows: [
                [1, 2, 0],
                [2, 4, 1],
                [3, 2, 2],
                [4, 1, 3],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out", "1,0": "found", "1,1": "found", "1,2": "found", "2,0": "out", "2,1": "out", "2,2": "out", "3,0": "found", "3,1": "found", "3,2": "found" },
            },
            {
              kind: "hash",
              label: "min-heap",
              entries: [
                { key: "p = 1", value: "task 3", state: "active" },
                { key: "p = 4", value: "task 1" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "4" }] },
          ],
        },
        {
          title: "Pop the shortest: (1, task 3)",
          body:
            "`1 < 4`, so task 3 is popped before task 1.\n\nOnly `(4, task 1)` remains in the heap.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "vs", right: "4", result: "1", verdictText: "task 3 pops first" },
            { kind: "hash", label: "min-heap after pop", entries: [{ key: "p = 4", value: "task 1", state: "muted" }] },
            { kind: "vars", items: [{ name: "j", value: "3" }] },
          ],
        },
        {
          title: "Run task 3: 5 + 1 = 6",
          body: "`time = 5 + 1 = 6` and `order = [0, 2, 3]`.\n\nOnly task 1 is left, both in the heap and unscheduled.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "time", value: "6" },
                { name: "order", value: "[0, 2, 3]" },
              ],
            },
          ],
        },
        {
          title: "Pop the last task: (4, task 1)",
          body:
            "The heap has a single entry, so the pop is forced: `p = 4, j = 1`.\n\nNow `i == n` and the heap is empty - the while loop is about to end.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "min-heap", entries: [], emptyHint: "empty - all tasks popped" },
            {
              kind: "vars",
              items: [
                { name: "p", value: "4" },
                { name: "j", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return [0, 2, 3, 1]",
          body:
            "Task 1 runs for its 4 units, so `time` ends at `6 + 4 = 10` and the order ends as `[0, 2, 3, 1]` - identical to the brute-force result.\n\nSorting is O(n log n), and each task is pushed and popped once at O(log n) each: O(n log n) overall.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "jobs (sorted)",
              rows: [
                [1, 2, 0],
                [2, 4, 1],
                [3, 2, 2],
                [4, 1, 3],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found", "2,0": "found", "2,1": "found", "2,2": "found", "3,0": "found", "3,1": "found", "3,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "time", value: "10 = 6 + 4" },
                { name: "order", value: "[0, 2, 3, 1]", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[0, 2, 3, 1]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
