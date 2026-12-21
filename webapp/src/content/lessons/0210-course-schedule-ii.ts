import type { Lesson } from "../../lib/types";

export const courseScheduleII: Lesson = {
  question: 210,
  statement:
    "There are `numCourses` courses labelled `0` to `numCourses - 1`. Each pair `prerequisites[i] = [a, b]` means course `b` must be taken before course `a`. Return any order that lets you finish every course, or `[]` if none exists because the prerequisites contain a cycle.",
  example: {
    input: "numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]",
    output: "[0,1,2,3]  (or [0,2,1,3])",
    explanation: "Course 0 has no prerequisites. Courses 1 and 2 need 0, and course 3 needs both 1 and 2.",
  },
  tags: ["Depth-First Search", "Breadth-First Search", "Graph", "Topological Sort"],
  approaches: [
    {
      id: "kahn-bfs",
      name: "Kahn's algorithm (BFS)",
      tagline: "Count the prerequisites each course still needs, start with the zeros, and unlock courses as counts drop to zero.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "adj, indegree = defaultdict(list), [0] * num_courses",
        "for course, prereq in prerequisites:",
        "    adj[prereq].append(course)    # prereq unlocks course",
        "    indegree[course] += 1",
        "queue = [c for c in range(num_courses) if indegree[c] == 0]",
        "order = []",
        "while queue:",
        "    course = queue.pop(0)",
        "    order.append(course)",
        "    for nxt in adj[course]:",
        "        indegree[nxt] -= 1",
        "        if indegree[nxt] == 0:",
        "            queue.append(nxt)",
        "return order if len(order) == num_courses else []",
      ],
      code: `from collections import defaultdict, deque

def find_order(num_courses, prerequisites):
    adj = defaultdict(list)
    indegree = [0] * num_courses
    for course, prereq in prerequisites:
        adj[prereq].append(course)
        indegree[course] += 1
    queue = deque(c for c in range(num_courses) if indegree[c] == 0)
    order = []
    while queue:
        course = queue.popleft()
        order.append(course)
        for nxt in adj[course]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return order if len(order) == num_courses else []`,
      steps: [
        {
          title: "Build adj and indegree",
          body:
            "Each pair `[course, prereq]` is a directed edge `prereq → course`. Four pairs fill two structures: `adj[prereq]` lists what it unlocks, and `indegree[course]` counts how many prerequisites it still has.\n\nCourse 3 appears in `[3,1]` and `[3,2]`, so `indegree[3] = 2`. Everybody else is pointed at once or not at all: `indegree = [0, 1, 1, 2]`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "adj (prereq → unlocks)",
              entries: [
                { key: "0", value: "→ 1, 2" },
                { key: "1", value: "→ 3" },
                { key: "2", value: "→ 3" },
              ],
            },
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Scan for zero indegree",
          body:
            "Before enqueueing anything, read every count: `indegree = [0, 1, 1, 2]`. Only course 0 is at zero, so it is the only course ready right now.\n\nCourses 1 and 2 are each waiting on 0, and course 3 is waiting on 1 and 2.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "0", value: "0 → ready", state: "found" },
                { key: "1", value: "1 → blocked", state: "muted" },
                { key: "2", value: "1 → blocked", state: "muted" },
                { key: "3", value: "2 → blocked", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Seed the queue with 0",
          body:
            "The scan produced exactly one zero, so `queue = [0]`. This queue is the frontier: courses that can be taken immediately, in any order.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "0", args: "ready", state: "active" }],
            },
            { kind: "vars", items: [{ name: "order", value: "[]" }] },
          ],
        },
        {
          title: "Pop 0 → order [0]",
          body:
            "`popleft()` removes 0 from the front and `order.append(0)` records it as taken. Course 0 now has a fixed position in the answer.\n\nThe queue is empty again, but 0's neighbours are about to refill it.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "order", values: [0], states: { 0: "found" } },
            { kind: "frames", label: "queue (front first)", frames: [] },
          ],
        },
        {
          title: "Unlock 1 and 2: 1 − 1 = 0 twice",
          body:
            "Every neighbour of 0 loses one prerequisite. `indegree[1]`: `1 − 1 = 0`. `indegree[2]`: `1 − 1 = 0`.\n\nBoth counts just reached zero. Nothing is enqueued in this step - the next one acts on this result.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "0", value: "0", state: "muted" },
                { key: "1", value: "0", state: "found" },
                { key: "2", value: "0", state: "found" },
                { key: "3", value: "2" },
              ],
            },
            {
              kind: "calc",
              label: "neighbour 1",
              left: "indegree[1]",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "reached 0",
            },
            {
              kind: "calc",
              label: "neighbour 2",
              left: "indegree[2]",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "reached 0",
            },
          ],
        },
        {
          title: "Enqueue 1 and 2",
          body:
            "Each course whose count hit zero joins the queue: `queue = [1, 2]`. Either one can be taken next - that freedom is exactly why both `[0,1,2,3]` and `[0,2,1,3]` are accepted.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "frames", label: "queue (front first)", frames: [{ name: "1" }, { name: "2" }] },
            { kind: "array", label: "order", values: [0], states: { 0: "found" } },
          ],
        },
        {
          title: "Pop 1 → check 3: 2 − 1 = 1",
          body:
            "`order = [0, 1]`. Course 1 unlocks 3, so decrement: `indegree[3]` goes from 2 to 1.\n\nThe result is 1, not 0 - course 3 still waits on course 2 - so it is not enqueued.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "order", values: [0, 1], states: { 0: "found", 1: "found" } },
            {
              kind: "calc",
              label: "neighbour 3",
              left: "indegree[3]",
              op: "−",
              right: "1",
              result: "1",
              verdict: "too-big",
              verdictText: "1 > 0 → not ready",
            },
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0" },
                { key: "3", value: "1", state: "active" },
              ],
            },
            { kind: "frames", label: "queue (front first)", frames: [{ name: "2" }] },
          ],
        },
        {
          title: "Pop 2 → 3: 1 − 1 = 0",
          body:
            "`order = [0, 1, 2]`. Course 2 also unlocks 3: `indegree[3] = 1 − 1 = 0`.\n\nThis time the count reached zero - the last prerequisite of course 3 is gone.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "order", values: [0, 1, 2], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "calc",
              label: "neighbour 3",
              left: "indegree[3]",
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
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "found" },
              ],
            },
            { kind: "frames", label: "queue (front first)", frames: [] },
          ],
        },
        {
          title: "0 == 0 → enqueue 3",
          body:
            "The check `if indegree[nxt] == 0` succeeds, so course 3 enters the queue. Every course has now been unlocked at least once.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "3", args: "ready", state: "active" }],
            },
            { kind: "hash", label: "indegree", entries: [{ key: "3", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Pop 3 → order complete",
          body:
            "`order = [0, 1, 2, 3]`. Course 3 has no outgoing edges, so the inner loop does nothing and the queue drains.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "frames", label: "queue (front first)", frames: [] },
          ],
        },
        {
          title: "Return the order",
          body:
            "`len(order) = 4` equals `num_courses`, so the check at the return passes and the order is returned.\n\nIf a cycle had blocked some courses, `len(order)` would be smaller than 4 and the answer would be `[]`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 2, 3]",
              sub: "also valid: [0, 2, 1, 3] · O(V + E)",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-postorder",
      name: "DFS + postorder",
      tagline: "Finish every prerequisite before a course, append on the way out, and use a visiting mark to catch cycles.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "WHITE, GRAY, BLACK = 0, 1, 2",
        "adj = defaultdict(list)",
        "for course, prereq in prerequisites:",
        "    adj[course].append(prereq)",
        "state = [WHITE] * num_courses",
        "order = []",
        "def dfs(course):",
        "    if state[course] != WHITE:",
        "        return state[course] == BLACK",
        "    state[course] = GRAY",
        "    for prereq in adj[course]:",
        "        if not dfs(prereq):",
        "            return False",
        "    state[course] = BLACK",
        "    order.append(course)",
        "    return True",
        "for course in range(num_courses):",
        "    if not dfs(course):",
        "        return []",
        "return order",
      ],
      code: `from collections import defaultdict

def find_order(num_courses, prerequisites):
    WHITE, GRAY, BLACK = 0, 1, 2
    adj = defaultdict(list)
    for course, prereq in prerequisites:
        adj[course].append(prereq)
    state = [WHITE] * num_courses
    order = []

    def dfs(course):
        if state[course] != WHITE:
            return state[course] == BLACK
        state[course] = GRAY
        for prereq in adj[course]:
            if not dfs(prereq):
                return False
        state[course] = BLACK
        order.append(course)
        return True

    for course in range(num_courses):
        if not dfs(course):
            return []
    return order`,
      steps: [
        {
          title: "Build adj: course → prerequisites",
          body:
            "The DFS stores the edges the other way round: `adj[course]` lists the courses that must come **before** it. So `[1,0]` adds 0 to `adj[1]`, and `[3,1]` plus `[3,2]` give `adj[3] = [1, 2]`.\n\nAll four courses start WHITE - unvisited.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "adj (course → prereqs)",
              entries: [
                { key: "0", value: "none" },
                { key: "1", value: "→ 0" },
                { key: "2", value: "→ 0" },
                { key: "3", value: "→ 1, 2" },
              ],
            },
            {
              kind: "array",
              label: "state",
              values: ["WHITE", "WHITE", "WHITE", "WHITE"],
              indexLabels: [0, 1, 2, 3],
              caption: "index = course",
            },
          ],
        },
        {
          title: "dfs(0): WHITE → GRAY",
          body:
            "The outer loop starts at course 0. First the guard is computed: `state[0] = WHITE`, and WHITE means *never visited*, so the call continues.\n\nThe course is painted GRAY - *being explored right now* - before its prerequisites are visited.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "state",
              values: ["GRAY", "WHITE", "WHITE", "WHITE"],
              states: { 0: "active" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0)", args: "state = GRAY", state: "active" }],
            },
          ],
        },
        {
          title: "0 has no prereqs → BLACK",
          body:
            "`adj[0]` is empty, so the `for` loop makes zero recursive calls. With nothing left to check, `state[0]` becomes BLACK - *finished* - and 0 is appended to `order`.\n\nPostorder append is the trick: a course is written only after everything it depends on.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "adj[0]",
              entries: [],
              emptyHint: "empty - the loop runs 0 times",
            },
            {
              kind: "array",
              label: "state",
              values: ["BLACK", "WHITE", "WHITE", "WHITE"],
              states: { 0: "found" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "array", label: "order", values: [0], states: { 0: "found" } },
          ],
        },
        {
          title: "dfs(1): GRAY, then ask 0",
          body:
            "Course 1 is WHITE, so it turns GRAY and its prerequisite list `[0]` is walked. The first call is `dfs(0)` - but 0 is already BLACK.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "state",
              values: ["BLACK", "GRAY", "WHITE", "WHITE"],
              states: { 1: "active" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1)", args: "state = GRAY", state: "active" }],
            },
          ],
        },
        {
          title: "0 is BLACK → True",
          body:
            "Inside `dfs(0)` the guard computes: `state[0] = BLACK ≠ WHITE`, so it returns `BLACK == BLACK` → True. No cycle, no re-exploration - a finished course is simply trusted.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "dfs(0) returns",
              entries: [
                { key: "state[0]", value: "BLACK ≠ WHITE", state: "muted" },
                { key: "return", value: "BLACK == BLACK → True", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0)", args: "already BLACK", state: "returning" },
                { name: "dfs(1)", args: "waiting on 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Finish 1 → BLACK, order [0,1]",
          body:
            "Every prerequisite of 1 returned True, so `state[1] = BLACK` and 1 joins the order.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "state",
              values: ["BLACK", "BLACK", "WHITE", "WHITE"],
              states: { 1: "found" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "array", label: "order", values: [0, 1], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "dfs(2): shortcut through 0",
          body:
            "Course 2 turns GRAY and calls `dfs(0)`. The guard sees BLACK and returns True at once, so 2 also becomes BLACK and is appended.\n\n`order = [0, 1, 2]` - appends happen as calls finish.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "state",
              values: ["BLACK", "BLACK", "BLACK", "WHITE"],
              states: { 2: "found" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "hash",
              label: "dfs(0) returns",
              entries: [{ key: "state[0]", value: "BLACK → True", state: "found" }],
            },
            {
              kind: "array",
              label: "order",
              values: [0, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "dfs(3): GRAY, ask 1",
          body:
            "The last course, 3, is WHITE → GRAY. `adj[3] = [1, 2]`, so the loop first calls `dfs(1)`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "state",
              values: ["BLACK", "BLACK", "BLACK", "GRAY"],
              states: { 3: "active" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(3)", args: "state = GRAY", state: "active" }],
            },
          ],
        },
        {
          title: "1 is BLACK → True",
          body:
            "The guard inside `dfs(1)`: `state[1] = BLACK ≠ WHITE` → return `BLACK == BLACK` → True. Prerequisite 1 is satisfied without any work.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "dfs(1) returns",
              entries: [
                { key: "state[1]", value: "BLACK ≠ WHITE", state: "muted" },
                { key: "return", value: "True", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "BLACK → True", state: "returning" },
                { name: "dfs(3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Next prereq: 2 is BLACK → True",
          body:
            "The loop moves to the second prerequisite, `dfs(2)`. Same result: `state[2] = BLACK` → True.\n\nBoth edges out of 3 are now satisfied.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "dfs(2) returns",
              entries: [
                { key: "state[2]", value: "BLACK ≠ WHITE", state: "muted" },
                { key: "return", value: "True", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "state",
              values: ["BLACK", "BLACK", "BLACK", "GRAY"],
              indexLabels: [0, 1, 2, 3],
            },
          ],
        },
        {
          title: "Finish 3 → order complete",
          body:
            "No prerequisite failed, so `state[3] = BLACK` and `order = [0, 1, 2, 3]`.\n\nOne subtlety: if `dfs` ever met a GRAY course, `state[course] == BLACK` would be False and the whole answer would become `[]` - that is the cycle check.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "state",
              values: ["BLACK", "BLACK", "BLACK", "BLACK"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "array",
              label: "order",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return order",
          body:
            "All four courses are BLACK, so the outer loop finishes and `order` is returned. It is the reverse of the finishing times: every prerequisite finished before the course that needs it.",
          pseudoLine: 20,
          codeLine: 25,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 2, 3]",
              sub: "DFS postorder = a valid topological order",
            },
          ],
        },
      ],
    },
  ],
};
