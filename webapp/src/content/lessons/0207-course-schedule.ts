import type { Lesson } from "../../lib/types";

export const courseSchedule: Lesson = {
  question: 207,
  statement:
    "There are `numCourses` courses, numbered `0` to `numCourses - 1`, and prerequisite pairs `[a, b]` meaning course `a` needs course `b` first. Return `true` if you can finish every course - that is, if the prerequisite graph contains no cycle.",
  example: {
    input: "numCourses = 2, prerequisites = [[1, 0]]",
    output: "true",
    explanation:
      "Take course 0, then course 1. With [[1, 0], [0, 1]] the answer would be false: each course needs the other, a cycle.",
  },
  tags: ["Graph", "Topological Sort", "DFS", "BFS"],
  approaches: [
    {
      id: "dfs-path",
      name: "DFS following every prerequisite",
      tagline: "From each course, walk every prerequisite chain. If a course reappears on the current path, there is a cycle.",
      time: "O(2^V) worst case",
      space: "O(V)",
      pseudocode: [
        "graph = defaultdict(list)",
        "for course, pre in prerequisites:",
        "    graph[course].append(pre)",
        "def has_cycle(node, path):",
        "    for pre in graph[node]:",
        "        if pre in path:",
        "            return True",
        "        if has_cycle(pre, path + [pre]):",
        "            return True",
        "    return False",
        "for c in range(numCourses):",
        "    if has_cycle(c, [c]):",
        "        return False",
        "return True",
      ],
      code: `def can_finish(num_courses, prerequisites):
    graph = defaultdict(list)
    for course, pre in prerequisites:
        graph[course].append(pre)
    def has_cycle(node, path):
        for pre in graph[node]:
            if pre in path:
                return True
            if has_cycle(pre, path + [pre]):
                return True
        return False
    for c in range(num_courses):
        if has_cycle(c, [c]):
            return False
    return True`,
      steps: [
        {
          title: "Turn pairs into a prerequisite graph",
          body:
            "Each pair `[course, pre]` is one edge: to take `course` you must first take `pre`. Store it as `graph[course] = [pre, ...]`.\n\nWith `[[1, 0]]`, course 1 has exactly one prerequisite: 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "prerequisites",
              rows: [[1, 0]],
              caption: "each row is [course, prerequisite]",
            },
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0]", state: "new" }] },
            { kind: "vars", items: [{ name: "numCourses", value: "2" }] },
          ],
        },
        {
          title: "Try course 0: does it lead back to itself?",
          body:
            "The outer loop starts a search from every course. `has_cycle(0, [0])` - the path already contains the course we started from.\n\nIf any prerequisite chain returns to 0, course 0 can never be taken.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "array", label: "path", values: [0], states: { 0: "active" } },
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0]" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "has_cycle", args: "node=0 · path=[0]", state: "active" }],
            },
          ],
        },
        {
          title: "graph[0] is empty → nothing to follow",
          body:
            "Course 0 has no prerequisites, so the `for` loop has nothing to iterate - its body never runs.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[]", state: "muted" },
                { key: "1", value: "[0]" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "has_cycle", args: "node=0 · path=[0]", state: "active" }],
            },
            { kind: "vars", items: [{ name: "prerequisites of 0", value: "none", state: "muted" }] },
          ],
        },
        {
          title: "has_cycle(0) returns False",
          body:
            "With no path left to explore, the function returns False - no cycle through 0.\n\nNote that nothing was recorded: a later search through 0 would redo all of this work.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "path", values: [0], states: { 0: "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "has_cycle", args: "node=0 → return False", state: "returning" }],
            },
          ],
        },
        {
          title: "Now course 1: path [1]",
          body:
            "The outer loop moves to course 1 and starts again from scratch: `has_cycle(1, [1])`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "array", label: "path", values: [1], states: { 0: "active" } },
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0]", state: "active" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "has_cycle", args: "node=1 · path=[1]", state: "active" }],
            },
          ],
        },
        {
          title: "Its prerequisite is 0 - is 0 already in the path?",
          body:
            "The loop reads `pre = 0` from `graph[1]`. Before deciding anything, check membership: is 0 in `[1]`? No.\n\nSo 0 is a new node on this path and we may descend into it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "path", values: [1], states: { 0: "active" } },
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0]", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "pre", value: "0" },
                { name: "0 in path?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Recurse: has_cycle(0, [1, 0])",
          body:
            "`path + [pre]` builds a new list `[1, 0]` and the call goes one level deeper. The stack now holds two frames.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "path", values: [1, 0], states: { 0: "visited", 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "has_cycle", args: "node=0 · path=[1, 0]", state: "active" },
                { name: "has_cycle", args: "node=1 · path=[1]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "No cycle found → true",
          body:
            "The deepest call returns False (0 has no prerequisites), course 1's loop ends without a cycle, and the outer loop finishes - so the answer is `true`.\n\nThe catch: with `[[1, 0], [0, 1]]` the path would be `[1, 0]` and then `pre = 1` would already be inside it - cycle found, answer `false`. Re-exploring shared subgraphs is also why the worst case is exponential.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0]" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "has_cycle", args: "node=0 → return False", state: "returning" },
                { name: "has_cycle", args: "node=1 → return False", state: "returning" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "no course leads back to itself" },
          ],
        },
      ],
    },
    {
      id: "dfs-colors",
      name: "DFS with three colors",
      tagline: "Mark each course gray while exploring it, black when it is safe. Meeting a gray course again means a cycle.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "graph = defaultdict(list)",
        "for course, pre in prerequisites:",
        "    graph[course].append(pre)",
        "color = [0] * numCourses      # 0 white, 1 gray, 2 black",
        "def dfs(node):",
        "    color[node] = 1          # exploring",
        "    for pre in graph[node]:",
        "        if color[pre] == 1:  # gray → cycle",
        "            return False",
        "        if color[pre] == 0 and not dfs(pre):",
        "            return False",
        "    color[node] = 2          # done, safe",
        "    return True",
        "for c in range(numCourses):",
        "    if color[c] == 0 and not dfs(c):",
        "        return False",
        "return True",
      ],
      code: `def can_finish(num_courses, prerequisites):
    graph = defaultdict(list)
    for course, pre in prerequisites:
        graph[course].append(pre)
    color = [0] * num_courses
    def dfs(node):
        color[node] = 1
        for pre in graph[node]:
            if color[pre] == 1:
                return False
            if color[pre] == 0 and not dfs(pre):
                return False
        color[node] = 2
        return True
    for c in range(num_courses):
        if color[c] == 0 and not dfs(c):
            return False
    return True`,
      steps: [
        {
          title: "White, gray, black",
          body:
            "Instead of a path list, give each course a color: **white** (0) = never visited, **gray** (1) = currently being explored, **black** (2) = finished and proven safe.\n\nA gray course met again means we walked in a circle.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0]" }] },
            {
              kind: "array",
              label: "color",
              values: [0, 0],
              indexLabels: [0, 1],
              caption: "course index → color · both white (unvisited)",
            },
          ],
        },
        {
          title: "dfs(0): paint 0 gray",
          body:
            "The outer loop finds course 0 white and explores it. Gray means 'on the current stack' - if anything below points back to 0, we have a cycle.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 0],
              states: { 0: "active" },
              indexLabels: [0, 1],
              caption: "gray = being explored",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=0", state: "active" }],
            },
          ],
        },
        {
          title: "0 has no prerequisites → paint it black",
          body:
            "`graph[0]` is empty, so nothing could lead back to 0. Mark it done: black = safe forever.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [2, 0],
              states: { 0: "found" },
              indexLabels: [0, 1],
              caption: "black = finished, safe",
            },
            { kind: "hash", label: "graph", entries: [{ key: "0", value: "[]", state: "muted" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=0 → return True", state: "returning" }],
            },
          ],
        },
        {
          title: "dfs(1): paint 1 gray",
          body:
            "Course 1 is still white, so explore it next. The stack holds one frame: `dfs(1)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [2, 1],
              states: { 1: "active" },
              indexLabels: [0, 1],
            },
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0]", state: "active" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=1", state: "active" }],
            },
          ],
        },
        {
          title: "pre = 0 is black, not gray",
          body:
            "The only prerequisite is 0. Color check: `color[0] = 2`. Gray (1) would mean a cycle - black is fine, 0 is finished.\n\nThe comparison happens before any decision; nothing is returned here.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [2, 1],
              indexLabels: [0, 1],
              pointers: [{ name: "pre", index: 0 }],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "color[pre]", value: "2 (black)" },
                { name: "is gray?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Not white either → skip the recursion",
          body:
            "`color[pre] == 0` is false, so `dfs(0)` is **not** called again - that is the memoization: a black node is never re-explored.\n\nThe path-list version would have re-walked 0's whole subtree here.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [2, 1],
              indexLabels: [0, 1],
              pointers: [{ name: "pre", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "color[pre] == 0?", value: "no", state: "muted" },
                { name: "dfs(0) called?", value: "no - already black", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Paint 1 black: both courses safe",
          body:
            "Course 1's loop ends without ever finding gray, so `color[1] = 2` and `dfs(1)` returns True.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [2, 2],
              states: { 1: "found" },
              indexLabels: [0, 1],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=1 → return True", state: "returning" }],
            },
          ],
        },
        {
          title: "All courses black → true",
          body:
            "Every course was visited once and no gray was ever re-entered, so the answer is `true`. Each course and edge is touched once: O(V + E).\n\nFor `[[1, 0], [0, 1]]`: `dfs(1)` paints 1 gray, `dfs(0)` paints 0 gray, then sees `color[1] == 1` → returns False.",
          pseudoLine: 17,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(V + E) time · O(V + E) space" },
          ],
        },
      ],
    },
    {
      id: "kahn",
      name: "Kahn's topological sort (BFS)",
      tagline: "Count each course's unmet prerequisites, then repeatedly take a course with zero. If fewer than all courses come out, a cycle blocked the rest.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "indegree = [0] * numCourses",
        "graph = defaultdict(list)",
        "for course, pre in prerequisites:",
        "    indegree[course] += 1",
        "    graph[pre].append(course)",
        "queue = [c for c in range(numCourses) if indegree[c] == 0]",
        "taken = 0",
        "while queue:",
        "    c = queue.pop(0)",
        "    taken += 1",
        "    for nxt in graph[c]:",
        "        indegree[nxt] -= 1",
        "        if indegree[nxt] == 0:",
        "            queue.append(nxt)",
        "return taken == numCourses",
      ],
      code: `def can_finish(num_courses, prerequisites):
    indegree = [0] * num_courses
    graph = defaultdict(list)
    for course, pre in prerequisites:
        indegree[course] += 1
        graph[pre].append(course)
    queue = deque(c for c in range(num_courses) if indegree[c] == 0)
    taken = 0
    while queue:
        c = queue.popleft()
        taken += 1
        for nxt in graph[c]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return taken == num_courses`,
      steps: [
        {
          title: "Course 1 owes one prerequisite",
          body:
            "Kahn's algorithm never follows paths - it just counts. `indegree[c]` = how many prerequisites course `c` still has unmet.\n\nPair `[1, 0]`: course 1 gets `indegree[1] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "prerequisites",
              rows: [[1, 0]],
              caption: "[course, prerequisite]",
            },
            {
              kind: "array",
              label: "indegree",
              values: [0, 1],
              states: { 1: "active" },
              indexLabels: [0, 1],
              caption: "course index → unmet prerequisites",
            },
          ],
        },
        {
          title: "Reverse edge: 0 unlocks 1",
          body:
            "When 0 is finished, course 1 becomes one step closer - so store the reverse edge `graph[0] = [1]`.\n\nForward edges say 'needs'; reverse edges say 'unlocks'.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "0", value: "[1]", state: "new" }] },
            { kind: "vars", items: [{ name: "meaning", value: "taking 0 unlocks 1" }] },
          ],
        },
        {
          title: "Only course 0 can start",
          body:
            "Seed the queue with every course whose indegree is already 0. Here `indegree = [0, 1]`, so only 0 qualifies: `queue = [0]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "indegree", values: [0, 1], indexLabels: [0, 1] },
            {
              kind: "array",
              label: "queue",
              values: [0],
              states: { 0: "active" },
              caption: "front is the left cell",
            },
          ],
        },
        {
          title: "Pop 0 from the front",
          body:
            "Take the course at the front: `c = 0`. It leaves the queue before anything else happens.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[]" },
                { name: "c", value: "0", state: "active" },
              ],
            },
            { kind: "array", label: "indegree", values: [0, 1], indexLabels: [0, 1], states: { 0: "visited" } },
          ],
        },
        {
          title: "taken = 1",
          body:
            "Count it: one course completed. `taken` is the only number that matters at the end.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "taken", value: "1", state: "found" },
                { name: "queue", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Course 0 unlocks 1: indegree 1 → 0",
          body:
            "For each course depending on 0, remove the satisfied prerequisite: `indegree[1] = 1 - 1 = 0`.\n\nThis decrement is computed first; the enqueue decision comes next.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "0", value: "[1]", state: "active" }] },
            { kind: "calc", label: "indegree[1]", left: "1", op: "−", right: "1", result: "0" },
            { kind: "array", label: "indegree", values: [0, 0], states: { 1: "compare" }, indexLabels: [0, 1] },
          ],
        },
        {
          title: "indegree is 0 → enqueue 1",
          body:
            "The check `indegree[nxt] == 0` is now true, so course 1 joins the back of the queue: `queue = [1]`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [1],
              states: { 0: "active" },
              caption: "course 1 is ready",
            },
            { kind: "vars", items: [{ name: "indegree[1]", value: "0 → enqueue", state: "found" }] },
          ],
        },
        {
          title: "Pop 1: the queue empties",
          body:
            "Course 1 has no dependents (`graph[1]` is empty), so the only work left is counting it.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[]" },
                { name: "c", value: "1", state: "active" },
              ],
            },
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "taken = 2",
          body:
            "Both courses are counted. The queue is empty, so the `while` loop exits.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "taken", value: "2", state: "found" },
                { name: "queue", value: "[]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "taken == numCourses → true",
          body:
            "`2 == 2`, so every course was taken: no cycle. A cycle's courses would never reach indegree 0 - with `[[1, 0], [0, 1]]` the queue starts empty and `taken` stays 0, giving `false`.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "true",
              verdict: "match",
              verdictText: "all courses taken - no cycle",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(V + E) time · O(V + E) space" },
          ],
        },
      ],
    },
  ],
};
