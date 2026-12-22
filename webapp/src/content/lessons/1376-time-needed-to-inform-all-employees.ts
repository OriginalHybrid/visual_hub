import type { Lesson } from "../../lib/types";

const MANAGER = [2, 2, -1, 2, 2, 2];
const INFORM_TIME = [0, 0, 1, 0, 0, 0];

export const timeNeededToInformAllEmployees: Lesson = {
  question: 1376,
  statement:
    "A company has `n` employees with unique IDs `0..n-1`, all reporting to `headID`. `manager[i]` is the manager of employee `i` and `manager[headID] = -1`. A manager needs `informTime[i]` minutes to inform one direct subordinate; the head starts the news and it cascades down the tree. Return the number of minutes until every employee has heard it.",
  example: {
    input: "n = 6, headID = 2, manager = [2,2,-1,2,2,2], informTime = [0,0,1,0,0,0]",
    output: "1",
    explanation: "The head (2) informs each of its 5 direct reports in 1 minute; none of them has anyone to inform.",
  },
  tags: ["Array", "Tree", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "walk-up",
      name: "Walk up from every employee",
      tagline: "For each employee, climb the manager chain to the head and add every delay on the way.",
      time: "O(n · h)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for e in range(n):",
        "    total = 0",
        "    while e != head_id:",
        "        parent = manager[e]",
        "        total += inform_time[parent]",
        "        e = parent",
        "    best = max(best, total)",
        "return best",
      ],
      code: `def num_of_minutes(n, head_id, manager, inform_time):
    best = 0
    for e in range(n):
        total = 0
        while e != head_id:
            parent = manager[e]
            total += inform_time[parent]
            e = parent
        best = max(best, total)
    return best`,
      steps: [
        {
          title: "Set up best and head_id",
          body:
            "Employee `e` hears the news once every manager above it has passed it along. So the arrival time of `e` is the sum of `inform_time` over all of its managers, from the head down to its direct manager.\n\nThe literal plan: climb up from **every** employee, keep the largest total in `best`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "manager",
              values: MANAGER,
              states: { 2: "muted" },
              caption: "index = employee · value = manager (-1 = head)",
            },
            { kind: "array", label: "inform_time", values: INFORM_TIME },
            {
              kind: "vars",
              items: [
                { name: "head_id", value: "2" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "e = 0: parent is 2",
          body:
            "Start the climb at employee 0 with `total = 0`. Since `e != head_id`, read `parent = manager[0] = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "manager",
              values: MANAGER,
              states: { 0: "active", 2: "muted" },
              pointers: [{ name: "e", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "e", value: "0" },
                { name: "parent", value: "2" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add the delay: 0 + 1",
          body:
            "`inform_time[2] = 1`: the head spends one minute informing a direct report.\n\n`total = 0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "inform_time",
              values: INFORM_TIME,
              states: { 2: "active" },
              pointers: [{ name: "parent", index: 2 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "e = 2 → the head, stop climbing",
          body:
            "`e = parent = 2`, and 2 is the head, so the while condition fails: nothing above the head can add delay. Employee 0 finishes with `total = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "manager",
              values: MANAGER,
              states: { 0: "visited", 2: "found" },
              pointers: [{ name: "e", index: 2 }],
            },
            {
              kind: "vars",
              items: [{ name: "e != head_id", value: "2 != 2 → False", state: "muted" }],
            },
          ],
        },
        {
          title: "best = max(0, 1) = 1",
          body: "Fold the finished climb into the answer: `best = max(0, 1) = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "found" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "e = 1: same chain, same 1",
          body:
            "Employee 1 also reports straight to the head: `parent = manager[1] = 2` and `total = 0 + inform_time[2] = 1`, so `best` stays 1.\n\nEmployees 3, 4 and 5 repeat this exactly.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "manager",
              values: MANAGER,
              states: { 1: "active", 2: "visited" },
              pointers: [{ name: "e", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "e = 2: the head hears at time 0",
          body:
            "When the climb starts at the head, the while loop never runs: `total` stays 0 and `best` is unchanged. The head is informed at time 0 by definition.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "Why this is the easy version",
            text: "Each of the n employees walks a chain of up to h managers. A deep company (h close to n) makes this O(n²).",
          },
          visual: [
            {
              kind: "array",
              label: "manager",
              values: MANAGER,
              states: { 2: "active" },
              pointers: [{ name: "e", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "Every employee was checked and the largest arrival time is 1.\n\nThe head informs its five reports in one minute and nobody else has anyone to inform.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "manager",
              values: MANAGER,
              states: { 2: "found", 0: "visited", 1: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "answer", label: "return", value: "1", sub: "the slowest chain costs 1 minute" },
          ],
        },
      ],
    },
    {
      id: "bfs",
      name: "BFS from the head",
      tagline: "Root the tree at the head and spread arrival times downward with a queue.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "children = adjacency lists from manager",
        "best = 0",
        "q = deque([(head_id, 0)])",
        "while q:",
        "    node, time = q.popleft()",
        "    time += inform_time[node]",
        "    best = max(best, time)",
        "    for c in children[node]:",
        "        q.append((c, time))",
        "return best",
      ],
      code: `from collections import deque

def num_of_minutes(n, head_id, manager, inform_time):
    children = [[] for _ in range(n)]
    for child, parent in enumerate(manager):
        if parent != -1:
            children[parent].append(child)

    best = 0
    q = deque([(head_id, 0)])
    while q:
        node, time = q.popleft()
        time += inform_time[node]
        best = max(best, time)
        for c in children[node]:
            q.append((c, time))
    return best`,
      steps: [
        {
          title: "Flip manager into children lists",
          body:
            "BFS moves **down** the tree, so invert the array: employee 2 manages 0, 1, 3, 4 and 5, and nobody else manages anyone.\n\nThe append runs once for every employee except the head.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "manager",
              values: MANAGER,
              states: { 2: "active" },
              caption: "index = employee · value = manager",
            },
            {
              kind: "hash",
              label: "children",
              entries: [{ key: "2", value: "[0, 1, 3, 4, 5]", state: "new" }],
              emptyHint: "no other manager has reports",
            },
          ],
        },
        {
          title: "Queue the head at time 0",
          body:
            "`best` starts at 0. The queue holds `(node, time)` pairs where `time` is when that node heard the news, so the head enters as `(2, 0)`.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: "[(2, 0)]" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pop (2, 0)",
          body:
            "Take the pair at the front: `node = 2`, `time = 0`. The queue is momentarily empty - the children will refill it.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "time", value: "0" },
                { name: "q", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Spread the news: 0 + 1",
          body:
            "The head needs `inform_time[2] = 1` minute per report, so a direct report hears it at `time + inform_time[node] = 0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "inform_time",
              values: INFORM_TIME,
              states: { 2: "active" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "best = max(0, 1) = 1",
          body: "Record how late the news has travelled so far: `best` becomes 1.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [{ kind: "vars", items: [{ name: "best", value: "1", state: "found" }] }],
        },
        {
          title: "Enqueue all five reports",
          body:
            "Each child of 2 enters the queue with the same arrival time: `[(0,1), (1,1), (3,1), (4,1), (5,1)]`.\n\nBFS will finish them in that order.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "children",
              entries: [{ key: "2", value: "[0, 1, 3, 4, 5]", state: "active" }],
            },
            {
              kind: "vars",
              items: [{ name: "q", value: "[(0,1), (1,1), (3,1), (4,1), (5,1)]", state: "new" }],
            },
          ],
        },
        {
          title: "Pop (0, 1): a leaf",
          body:
            "`node = 0`, `time = 1`. Employee 0 has `inform_time[0] = 0` and no children, so `time = 1 + 0 = 1`, nothing new is queued and `best` stays 1.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "inform_time",
              values: INFORM_TIME,
              states: { 0: "active", 2: "visited" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "1, 3, 4 and 5 behave the same",
          body:
            "Every remaining child pops with time 1, adds 0 and enqueues nothing. When the queue empties, the while loop ends.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: "[]" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "Each employee entered the queue once and each `inform_time` was read once - `O(n)` time, `O(n)` space for the children lists and the queue.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "dfs",
      name: "DFS with subtree max",
      tagline: "Recursively return the latest arrival time in each subtree - the head's answer is the global one.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "children = adjacency lists from manager",
        "def dfs(node, time):",
        "    time += inform_time[node]",
        "    best = time",
        "    for c in children[node]:",
        "        best = max(best, dfs(c, time))",
        "    return best",
        "return dfs(head_id, 0)",
      ],
      code: `def num_of_minutes(n, head_id, manager, inform_time):
    children = [[] for _ in range(n)]
    for child, parent in enumerate(manager):
        if parent != -1:
            children[parent].append(child)

    def dfs(node, time):
        time += inform_time[node]
        best = time
        for c in children[node]:
            best = max(best, dfs(c, time))
        return best

    return dfs(head_id, 0)`,
      steps: [
        {
          title: "Build the children lists",
          body:
            "Same inversion again: `children[parent].append(child)` for every employee except the head, giving `2 → [0, 1, 3, 4, 5]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "manager", values: MANAGER, states: { 2: "active" } },
            {
              kind: "hash",
              label: "children",
              entries: [{ key: "2", value: "[0, 1, 3, 4, 5]", state: "new" }],
            },
          ],
        },
        {
          title: "Call dfs(2, 0)",
          body:
            "`dfs(node, time)` receives the time at which `node` heard the news - 0 for the head - and returns the latest arrival time anywhere in its subtree.\n\nThe first frame enters with `time = 0`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(2, 0)", args: "time = 0", state: "active" }],
            },
          ],
        },
        {
          title: "time = 0 + 1 = 1",
          body: "Add the node's own informing delay: `inform_time[2] = 1`.\n\n`time = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "inform_time",
              values: INFORM_TIME,
              states: { 2: "active" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "best = 1",
          body:
            "The local best starts at the node's own arrival time: if no child is later, this subtree finishes in 1 minute.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(2, 0)", args: "time = 1 · best = 1", state: "active" }],
            },
          ],
        },
        {
          title: "First child: dfs(0, 1)",
          body:
            "The loop asks each child for its subtree maximum and keeps the largest. Child 0 hears the news at time 1, so the call is `dfs(0, 1)` - and the current frame waits for it.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 1)", args: "child of 2", state: "active" },
                { name: "dfs(2, 0)", args: "best = 1 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(0, 1): time = 1 + 0 = 1",
          body: "Employee 0 has `inform_time[0] = 0` and no children.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 1)", args: "time = 1 · leaf", state: "active" },
                { name: "dfs(2, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf returns 1",
          body: "With no children the loop is skipped and `return best` hands 1 back to the caller.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 1)", args: "→ returns 1", state: "returning" },
                { name: "dfs(2, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in dfs(2): max(1, 1) = 1",
          body:
            "The returned 1 ties the current best, so `best` stays 1. Child 1 is next and has exactly the same shape.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(2, 0)", args: "best = 1 · next child 1", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 1) also returns 1",
          body:
            "Employee 1: `time = 1 + 0 = 1`, no children, returns 1. Children 3, 4 and 5 are leaves too and repeat this.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", args: "→ returns 1", state: "returning" },
                { name: "dfs(2, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, 0) returns 1",
          body:
            "No child ever exceeded 1, so the head's subtree maximum is 1.\n\nEvery node is visited once → `O(n)` time; the call stack is the tree height `O(h)`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n) time · O(h) space" }],
        },
      ],
    },
  ],
};
