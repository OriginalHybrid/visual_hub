import type { Lesson } from "../../lib/types";

export const employeeImportance: Lesson = {
  question: 690,
  statement:
    "You are given a company's employees as rows `[id, importance, subordinates]` - `subordinates` lists the direct reports of that employee - plus one employee `id`. Return the total importance of that employee and all of their direct and indirect subordinates.",
  example: {
    input: "employees = [[1,5,[2,3]],[2,3,[]],[3,3,[]]], id = 1",
    output: "11",
    explanation: "Employee 1 contributes 5; subordinates 2 and 3 each contribute 3 → 5 + 3 + 3 = 11.",
  },
  tags: ["Hash Table", "Depth-First Search", "Breadth-First Search", "Tree"],
  approaches: [
    {
      id: "linear-scan",
      name: "Stack + linear scan",
      tagline: "Walk the tree with a stack, but find each employee by scanning the whole list.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "stack = [id]",
        "total = 0",
        "while stack is not empty:",
        "    curr = stack.pop()",
        "    scan rows for the one with id == curr",
        "    total += its importance",
        "    push its subordinates",
        "return total",
      ],
      code: `def get_importance(employees, id):
    total = 0
    stack = [id]
    while stack:
        curr = stack.pop()
        for emp in employees:
            if emp[0] == curr:
                total += emp[1]
                stack.extend(emp[2])
                break
    return total`,
      steps: [
        {
          title: "Start with the requested id",
          body:
            "The stack holds every employee still to visit, starting with `id = 1`, and `total` starts at 0.\n\nThe catch: nothing is indexed yet, so finding an employee means scanning the rows one by one.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "employees",
              rows: [
                [1, 5, "[2, 3]"],
                [2, 3, "[]"],
                [3, 3, "[]"],
              ],
              caption: "columns: id · importance · subordinates",
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pop 1 → row 0 matches",
          body:
            "Take `curr = 1` off the stack and scan from row 0: its id is 1, so `emp[0] == curr` is true and the loop breaks immediately.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "employees",
              rows: [
                [1, 5, "[2, 3]"],
                [2, 3, "[]"],
                [3, 3, "[]"],
              ],
              states: { "0,0": "compare" },
              caption: "row 0 is the first row checked",
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "calc",
              label: "row 0: emp[0] == curr",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "ids match → row found",
            },
          ],
        },
        {
          title: "Add importance: 0 + 5",
          body:
            "Row 0's importance is 5, so `total += 5`.\n\n`0 + 5 = 5`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "employees",
              rows: [
                [1, 5, "[2, 3]"],
                [2, 3, "[]"],
                [3, 3, "[]"],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Push subordinates [2, 3]",
          body:
            "`stack.extend([2, 3])` puts both direct reports on the stack. 3 was pushed last, so it sits on top and is visited next.\n\nThen `break` leaves the row scan - the next employee starts a fresh scan.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "employees",
              rows: [
                [1, 5, "[2, 3]"],
                [2, 3, "[]"],
                [3, 3, "[]"],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 3 → rows 0, 1 fail, row 2 matches",
          body:
            "Now `curr = 3`. The scan checks row 0 (id 1 ≠ 3), row 1 (id 2 ≠ 3), and finally row 2 (id 3 = 3).\n\nThat is the hidden cost of this approach: every lookup re-reads the list from the top.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "employees",
              rows: [
                [1, 5, "[2, 3]"],
                [2, 3, "[]"],
                [3, 3, "[]"],
              ],
              states: { "0,0": "muted", "1,0": "muted", "2,0": "compare" },
              caption: "1 ≠ 3, 2 ≠ 3, 3 == 3",
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }], topLabel: "top" },
          ],
        },
        {
          title: "Add importance: 5 + 3",
          body:
            "Row 2's importance is 3 and it has no subordinates.\n\n`5 + 3 = 8`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "employees",
              rows: [
                [1, 5, "[2, 3]"],
                [2, 3, "[]"],
                [3, 3, "[]"],
              ],
              states: { "2,0": "found", "2,1": "found" },
            },
            { kind: "calc", left: "5", op: "+", right: "3", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Pop 2 → row 1 matches",
          body:
            "Last stack entry: `curr = 2`. Scan row 0 (1 ≠ 2), then row 1 (2 = 2).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "employees",
              rows: [
                [1, 5, "[2, 3]"],
                [2, 3, "[]"],
                [3, 3, "[]"],
              ],
              states: { "0,0": "muted", "1,0": "compare", "2,0": "muted" },
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "calc",
              label: "row 1: emp[0] == curr",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "ids match → row found",
            },
          ],
        },
        {
          title: "Add importance: 8 + 3",
          body:
            "Row 1's importance is 3, no subordinates.\n\n`8 + 3 = 11`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "employees",
              rows: [
                [1, 5, "[2, 3]"],
                [2, 3, "[]"],
                [3, 3, "[]"],
              ],
              states: { "1,0": "found", "1,1": "found" },
            },
            { kind: "calc", left: "8", op: "+", right: "3", result: "11" },
            { kind: "vars", items: [{ name: "total", value: "11", state: "found" }] },
          ],
        },
        {
          title: "Stack empty → return 11",
          body:
            "Every pushed employee was visited exactly once - but each visit rescanned the list, which is why this version is `O(n²)`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "answer", label: "return", value: "11", sub: "5 + 3 + 3" },
          ],
        },
      ],
    },
    {
      id: "bfs-map",
      name: "BFS with a map",
      tagline: "Index every employee by id, then expand the tree level by level with a queue.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "info = {id: employee row}",
        "total = 0",
        "q = queue holding id",
        "while q is not empty:",
        "    curr = q.popleft()",
        "    total += info[curr]'s importance",
        "    enqueue info[curr]'s subordinates",
        "return total",
      ],
      code: `from collections import deque

def get_importance(employees, id):
    info = {e[0]: e for e in employees}
    total = 0
    q = deque([id])
    while q:
        curr = q.popleft()
        total += info[curr][1]
        q.extend(info[curr][2])
    return total`,
      steps: [
        {
          title: "Index the rows by id",
          body:
            "Build one dictionary `info` mapping each id to its row. Every later lookup is `O(1)` instead of a scan.\n\nThe queue starts with the requested id and `total` starts at 0.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "info",
              entries: [
                { key: "1", value: "imp 5 · subs [2, 3]", state: "active" },
                { key: "2", value: "imp 3 · subs []" },
                { key: "3", value: "imp 3 · subs []" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "[1]" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pop 1 from the front",
          body:
            "`q.popleft()` takes the oldest entry: `curr = 1`. The queue is momentarily empty - its subordinates will refill it.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "info",
              entries: [
                { key: "1", value: "imp 5 · subs [2, 3]", state: "found" },
                { key: "2", value: "imp 3 · subs []" },
                { key: "3", value: "imp 3 · subs []" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1" },
                { name: "q", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Add importance: 0 + 5",
          body: "`info[1]` has importance 5.\n\n`0 + 5 = 5`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "info",
              entries: [
                { key: "1", value: "imp 5 · subs [2, 3]", state: "found" },
                { key: "2", value: "imp 3 · subs []" },
                { key: "3", value: "imp 3 · subs []" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Enqueue 2 and 3",
          body:
            "`q.extend([2, 3])` appends both reports at the back. BFS visits 2 before 3 because 2 entered the queue first.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "info",
              entries: [
                { key: "1", value: "imp 5 · subs [2, 3]", state: "found" },
                { key: "2", value: "imp 3 · subs []" },
                { key: "3", value: "imp 3 · subs []" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "[2, 3]", state: "new" },
                { name: "front", value: "2" },
                { name: "total", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Pop 2 → 5 + 3 = 8",
          body:
            "`curr = 2`, importance 3, no subordinates - nothing is enqueued.\n\n`5 + 3 = 8`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "info",
              entries: [
                { key: "1", value: "imp 5 · subs [2, 3]" },
                { key: "2", value: "imp 3 · subs []", state: "found" },
                { key: "3", value: "imp 3 · subs []" },
              ],
            },
            { kind: "calc", left: "5", op: "+", right: "3", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "q", value: "[3]" },
                { name: "total", value: "8", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 → 8 + 3 = 11",
          body:
            "`curr = 3`, importance 3, no subordinates.\n\n`8 + 3 = 11` and the queue is empty.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "info",
              entries: [
                { key: "1", value: "imp 5 · subs [2, 3]" },
                { key: "2", value: "imp 3 · subs []" },
                { key: "3", value: "imp 3 · subs []", state: "found" },
              ],
            },
            { kind: "calc", left: "8", op: "+", right: "3", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "q", value: "[]" },
                { name: "total", value: "11", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Queue empty → return 11",
          body:
            "Each employee enters and leaves the queue once and each dictionary lookup is constant time - `O(n)` overall.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "11", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "dfs-map",
      name: "DFS with a map",
      tagline: "Index every employee by id, then follow each branch to its end before backtracking.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "importance = {id: value}",
        "subs = {id: subordinate ids}",
        "dfs(emp_id):",
        "    total = importance[emp_id]",
        "    for sub in subs[emp_id]:",
        "        total += dfs(sub)",
        "    return total",
        "return dfs(id)",
      ],
      code: `def get_importance(employees, id):
    importance = {e[0]: e[1] for e in employees}
    subs = {e[0]: e[2] for e in employees}
    def dfs(emp_id):
        total = importance[emp_id]
        for sub in subs[emp_id]:
            total += dfs(sub)
        return total
    return dfs(id)`,
      steps: [
        {
          title: "Two maps: importance and subordinates",
          body:
            "Split each row into two dictionaries. `importance[i]` gives the value of employee `i`, `subs[i]` gives their direct reports.\n\nBoth lookups are `O(1)`, so the tree can be walked without ever rescanning the list.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "importance",
              entries: [
                { key: "1", value: "5", state: "active" },
                { key: "2", value: "3" },
                { key: "3", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "subs",
              entries: [
                { key: "1", value: "[2, 3]" },
                { key: "2", value: "[]" },
                { key: "3", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "dfs(1): total = 5, recurse into 2",
          body:
            "The call starts with `total = importance[1] = 5`, then loops over `subs[1] = [2, 3]`. The first report is 2, so `dfs(2)` is called - the current frame waits for it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1)", args: "total = 5 · next sub = 2", state: "active" }],
            },
            {
              kind: "hash",
              label: "subs",
              entries: [
                { key: "1", value: "[2, 3]", state: "active" },
                { key: "2", value: "[]" },
                { key: "3", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "dfs(2): no reports → return 3",
          body:
            "Inside `dfs(2)`: `total = 3` and `subs[2] = []`, so the loop body never runs and the function returns 3 to its caller.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "total = 3 · returning 3", state: "returning" },
                { name: "dfs(1)", args: "total = 5 · waiting on 2", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Back in dfs(1): 5 + 3 = 8",
          body:
            "The returned 3 is added to the waiting frame: `total = 5 + 3 = 8`. The loop continues with the second report, 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1)", args: "total = 8 · next sub = 3", state: "active" }],
            },
            { kind: "calc", left: "5", op: "+", right: "3", result: "8" },
          ],
        },
        {
          title: "dfs(3): no reports → return 3",
          body: "Same shape as dfs(2): `total = 3`, `subs[3] = []`, return 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "total = 3 · returning 3", state: "returning" },
                { name: "dfs(1)", args: "total = 8 · waiting on 3", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Back in dfs(1): 8 + 3 = 11",
          body:
            "Add the last return value: `total = 8 + 3 = 11`. The loop is done, so `dfs(1)` returns 11.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1)", args: "returning 11", state: "returning" }],
            },
            { kind: "calc", left: "8", op: "+", right: "3", result: "11" },
          ],
        },
        {
          title: "Return dfs(id) = 11",
          body:
            "Every employee is visited once; the extra space is just the recursion depth `h`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "11", sub: "O(n) time · O(h) space" }],
        },
      ],
    },
  ],
};
