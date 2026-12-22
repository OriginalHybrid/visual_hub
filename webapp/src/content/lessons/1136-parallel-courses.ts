import type { Lesson } from "../../lib/types";

export const parallelCourses: Lesson = {
  question: 1136,
  statement:
    "There are `n` courses labelled `1` to `n`. Each pair `relations[i] = [prev, next]` means course `prev` must be taken before course `next`. In one semester you may take any number of courses, as long as every prerequisite was taken in an earlier semester. Return the minimum number of semesters needed to take all courses, or `-1` if that is impossible.",
  example: {
    input: "n = 4, relations = [[2,1],[3,1],[1,4]]",
    output: "3",
    explanation: "Semester 1: courses 2 and 3. Semester 2: course 1. Semester 3: course 4.",
  },
  tags: ["Graph", "Topological Sort", "Breadth-First Search"],
  approaches: [
    {
      id: "simulate-semesters",
      name: "Simulate semesters",
      tagline: "Every round, rescan all courses and take whatever has its prerequisites finished. Stop when nothing is ready.",
      time: "O(n·(n + E))",
      space: "O(n + E)",
      pseudocode: [
        "prereqs = defaultdict(list)",
        "for prev, nxt in relations:",
        "    prereqs[nxt].append(prev)",
        "taken = [False] * (n + 1)",
        "semesters, left = 0, n",
        "while left:",
        "    ready = [c for c in range(1, n + 1) if not taken[c] and all(taken[p] for p in prereqs[c])]",
        "    if not ready: return -1        # cycle",
        "    for c in ready: taken[c] = True",
        "    left -= len(ready)",
        "    semesters += 1",
        "return semesters",
      ],
      code: `from collections import defaultdict

def minimum_semesters(n, relations):
    prereqs = defaultdict(list)
    for prev, nxt in relations:
        prereqs[nxt].append(prev)

    taken = [False] * (n + 1)
    semesters, left = 0, n
    while left:
        ready = [c for c in range(1, n + 1)
                 if not taken[c] and all(taken[p] for p in prereqs[c])]
        if not ready:
            return -1
        for c in ready:
            taken[c] = True
        left -= len(ready)
        semesters += 1
    return semesters`,
      steps: [
        {
          title: "Build prereqs: who comes first",
          body:
            "Flip each relation into a prerequisite list: `[2,1]` says 2 must be taken before 1, so `prereqs[1]` gets 2; `[3,1]` adds 3 to the same list; `[1,4]` gives `prereqs[4] = [1]`.\n\nCourses 2 and 3 have no prerequisites at all. `taken` starts all False.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "prereqs (course → must come first)",
              entries: [
                { key: "1", value: "2, 3" },
                { key: "2", value: "none" },
                { key: "3", value: "none" },
                { key: "4", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "taken",
              values: ["False", "False", "False", "False"],
              indexLabels: [1, 2, 3, 4],
              caption: "index = course",
            },
          ],
        },
        {
          title: "Semester 1 scan: only 2 and 3",
          body:
            "Before taking anything, test every course. Course 1 needs 2 and 3 - neither is taken - so it is blocked. Courses 2 and 3 need nothing: ready. Course 4 needs 1, also blocked.\n\nThe scan yields `ready = [2, 3]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "check",
              entries: [
                { key: "1", value: "needs 2, 3 → blocked", state: "muted" },
                { key: "2", value: "no prereqs → ready", state: "found" },
                { key: "3", value: "no prereqs → ready", state: "found" },
                { key: "4", value: "needs 1 → blocked", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "ready", value: "[2, 3]" }] },
          ],
        },
        {
          title: "Take 2 and 3: left 4 − 2 = 2",
          body:
            "Both ready courses are marked taken. Two courses finished, so `left = 4 − 2 = 2`, and the semester counter becomes 1.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "taken",
              values: ["False", "True", "True", "False"],
              indexLabels: [1, 2, 3, 4],
              states: { 1: "found", 2: "found" },
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2", verdictText: "courses left" },
            {
              kind: "vars",
              items: [
                { name: "semesters", value: "1" },
                { name: "left", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Semester 2 scan: ready = [1]",
          body:
            "Rescan every unfinished course. Course 1's prerequisites 2 and 3 are taken now → ready. Course 4 still waits on 1 → blocked.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "check",
              entries: [
                { key: "1", value: "needs 2, 3 → both taken", state: "found" },
                { key: "4", value: "needs 1 → blocked", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "taken",
              values: ["True", "True", "True", "False"],
              indexLabels: [1, 2, 3, 4],
            },
          ],
        },
        {
          title: "Take 1: left 2 − 1 = 1",
          body:
            "`taken[1] = True`, `left = 2 − 1 = 1`, and `semesters = 2`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "taken",
              values: ["True", "True", "True", "False"],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "courses left" },
            {
              kind: "vars",
              items: [
                { name: "semesters", value: "2" },
                { name: "left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Semester 3 scan: ready = [4]",
          body:
            "Course 4's only prerequisite, 1, is taken → ready. It is the last unfinished course.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "check",
              entries: [{ key: "4", value: "needs 1 → taken", state: "found" }],
            },
            {
              kind: "array",
              label: "taken",
              values: ["True", "True", "True", "False"],
              indexLabels: [1, 2, 3, 4],
            },
          ],
        },
        {
          title: "Take 4: left 1 − 1 = 0",
          body:
            "`taken[4] = True`, `left = 0`, `semesters = 3`. The while loop will stop because nothing is left to take.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "taken",
              values: ["True", "True", "True", "True"],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "courses left" },
            {
              kind: "vars",
              items: [
                { name: "semesters", value: "3" },
                { name: "left", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "`left` reached 0, so all courses were taken and the answer is 3 semesters.\n\nIf a scan had ever found nothing ready while courses remained (a cycle), line 14 would return -1 instead.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n·(n + E)) time · O(n + E) space" },
          ],
        },
      ],
    },
    {
      id: "kahn-levels",
      name: "Kahn's algorithm (BFS levels)",
      tagline: "Count pending prerequisites, queue the zeros, and process one whole semester per queue level.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "adj, indegree = defaultdict(list), [0] * (n + 1)",
        "for prev, nxt in relations:",
        "    adj[prev].append(nxt)",
        "    indegree[nxt] += 1",
        "queue = deque(c for c in range(1, n + 1) if indegree[c] == 0)",
        "semesters = taken = 0",
        "while queue:",
        "    semesters += 1",
        "    for _ in range(len(queue)):      # one whole semester",
        "        course = queue.popleft()",
        "        taken += 1",
        "        for nxt in adj[course]:",
        "            indegree[nxt] -= 1",
        "            if indegree[nxt] == 0:",
        "                queue.append(nxt)",
        "return semesters if taken == n else -1",
      ],
      code: `from collections import defaultdict, deque

def minimum_semesters(n, relations):
    adj = defaultdict(list)
    indegree = [0] * (n + 1)
    for prev, nxt in relations:
        adj[prev].append(nxt)
        indegree[nxt] += 1

    queue = deque(c for c in range(1, n + 1) if indegree[c] == 0)
    semesters = taken = 0
    while queue:
        semesters += 1
        for _ in range(len(queue)):
            course = queue.popleft()
            taken += 1
            for nxt in adj[course]:
                indegree[nxt] -= 1
                if indegree[nxt] == 0:
                    queue.append(nxt)
    return semesters if taken == n else -1`,
      steps: [
        {
          title: "Build adj and indegree",
          body:
            "Each relation `[prev, nxt]` is a directed edge `prev → nxt`. `adj[prev]` lists what it unlocks; `indegree[nxt]` counts how many prerequisites it still needs.\n\nCourse 1 is pointed at by 2 and 3, so `indegree[1] = 2`. Course 4 is pointed at by 1 → 1. Courses 2 and 3 have no prerequisites → 0.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "adj (prev → unlocks)",
              entries: [
                { key: "1", value: "→ 4" },
                { key: "2", value: "→ 1" },
                { key: "3", value: "→ 1" },
              ],
            },
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "0" },
                { key: "3", value: "0" },
                { key: "4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Read the counts: 2 and 3 are ready",
          body:
            "Before enqueueing anything, read the whole table: `indegree = [2, 0, 0, 1]` for courses 1..4. Only the zeros can start - courses 2 and 3.\n\nCourse 1 waits for two prerequisites and course 4 for one.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "1", value: "2 → blocked", state: "muted" },
                { key: "2", value: "0 → ready", state: "found" },
                { key: "3", value: "0 → ready", state: "found" },
                { key: "4", value: "1 → blocked", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Seed the queue: [2, 3]",
          body:
            "The zero scan fills the queue in course order: `queue = [2, 3]`. Both counters start at zero.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "2" }, { name: "3" }],
            },
            {
              kind: "vars",
              items: [
                { name: "semesters", value: "0" },
                { name: "taken", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Semester 1 opens",
          body:
            "`while queue` is true, so `semesters = 1`. The inner loop runs exactly `len(queue) = 2` times: every course that was ready when the semester started.\n\nAnything unlocked now waits for the next semester - that is what makes the level count exact.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "semesters", value: "1", state: "active" },
                { name: "taken", value: "0" },
              ],
            },
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "2" }, { name: "3" }],
            },
          ],
        },
        {
          title: "Pop 2 → course 1: 2 − 1 = 1",
          body:
            "Remove 2 from the front and walk its only edge `2 → 1`: `indegree[1]` drops from 2. The result is 1, not 0 - course 1 still waits on course 3, so nothing is enqueued.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "frames", label: "queue (front first)", frames: [{ name: "3" }] },
            {
              kind: "calc",
              label: "indegree[1]",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "too-big",
              verdictText: "1 > 0 → still blocked",
            },
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0" },
                { key: "4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 → course 1: 1 − 1 = 0",
          body:
            "Pop 3 and relax `3 → 1`: `1 − 1 = 0`. The second and last prerequisite of course 1 is gone.\n\nThis step only computes the new count - the decision to enqueue is the next step.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "frames", label: "queue (front first)", frames: [] },
            {
              kind: "calc",
              label: "indegree[1]",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "reached 0",
            },
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "0 → enqueue 1",
          body:
            "`if indegree[1] == 0` passes, so course 1 joins the queue: `queue = [1]`. Both courses of the first level are taken: `taken = 2`.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            { kind: "frames", label: "queue (front first)", frames: [{ name: "1" }] },
            { kind: "hash", label: "indegree", entries: [{ key: "1", value: "0", state: "found" }] },
            { kind: "vars", items: [{ name: "taken", value: "2" }] },
          ],
        },
        {
          title: "Semester 2 opens",
          body:
            "The queue is not empty, so `semesters = 2`. It holds only course 1, so this level has a single course.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "semesters", value: "2", state: "active" },
                { name: "taken", value: "2" },
              ],
            },
            { kind: "frames", label: "queue (front first)", frames: [{ name: "1" }] },
          ],
        },
        {
          title: "Pop 1 → course 4: 1 − 1 = 0",
          body:
            "Course 1 unlocks course 4: `indegree[4]` drops from 1 to 0. Course 4 is now free.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "frames", label: "queue (front first)", frames: [] },
            {
              kind: "calc",
              label: "indegree[4]",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "reached 0",
            },
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "4", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Enqueue 4",
          body: "The zero check passes again: `queue = [4]`, `taken = 3`.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            { kind: "frames", label: "queue (front first)", frames: [{ name: "4" }] },
            { kind: "vars", items: [{ name: "taken", value: "3" }] },
          ],
        },
        {
          title: "Semester 3: pop 4, no edges",
          body:
            "One more level: `semesters = 3`. Pop 4: `adj[4]` is empty, so the inner loop does nothing. `taken` reaches 4 and the queue drains.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "semesters", value: "3", state: "active" },
                { name: "taken", value: "4" },
              ],
            },
            { kind: "hash", label: "adj[4]", entries: [], emptyHint: "empty - nothing to unlock" },
            { kind: "frames", label: "queue (front first)", frames: [] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The queue is empty and `taken = 4 = n`, so no course was stuck in a cycle: return `semesters = 3`.\n\nOn a cyclic graph the queue would dry up before every course was taken, and the guard would return -1.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(V + E) time · O(V + E) space" },
          ],
        },
      ],
    },
  ],
};
