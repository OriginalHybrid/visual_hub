import type { Lesson } from "../../lib/types";

export const killProcess: Lesson = {
  question: 582,
  statement:
    "You are given `n` processes, each with a unique PID in `pid` and its parent's PID at the same index in `ppid` (`ppid[i] = 0` marks a root). Killing a process also kills every process descended from it. Given the id `kill`, return the PIDs of all processes that get killed.",
  example: {
    input: "pid = [1, 3, 10, 5], ppid = [3, 0, 5, 3], kill = 5",
    output: "[5, 10]",
    explanation:
      "The tree is 0 → 3 → {1, 5} and 5 → 10, so killing 5 kills 5 and its only child 10. The order of the result does not matter.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Hash Table"],
  approaches: [
    {
      id: "repeated-scan",
      name: "Keep scanning until nothing changes",
      tagline: "Start with kill; every pass adds children whose parent is already killed.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "killed = [kill]",
        "changed = True",
        "while changed:",
        "    changed = False",
        "    for p, parent in zip(pid, ppid):",
        "        if parent in killed and p not in killed:",
        "            killed.append(p)",
        "            changed = True",
        "return killed",
      ],
      code: `def kill_process(pid, ppid, kill):
    killed = [kill]
    changed = True
    while changed:
        changed = False
        for p, parent in zip(pid, ppid):
            if parent in killed and p not in killed:
                killed.append(p)
                changed = True
    return killed`,
      steps: [
        {
          title: "Grow the killed set",
          body:
            "A process dies if its parent dies. Start with `killed = [kill] = [5]` and sweep every `(p, parent)` pair: whenever `parent` is already killed and `p` is not, add `p`.\n\nRepeat passes until a full sweep adds nothing - that is what the `changed` flag tracks.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "pid", values: [1, 3, 10, 5] },
            { kind: "array", label: "ppid", values: [3, 0, 5, 3] },
            { kind: "stack", label: "killed", items: [{ value: "5", state: "found" }] },
            { kind: "vars", items: [{ name: "changed", value: "True" }] },
          ],
        },
        {
          title: "Pair (1, 3): is 3 killed?",
          body:
            "First pair: `p = 1`, `parent = 3`. Compute `3 in killed` = `3 in [5]` → False. The condition fails, so 1 is skipped this pass.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pid",
              values: [1, 3, 10, 5],
              states: { 0: "active" },
              pointers: [{ name: "pair", index: 0 }],
            },
            {
              kind: "array",
              label: "ppid",
              values: [3, 0, 5, 3],
              states: { 0: "active" },
            },
            { kind: "stack", label: "killed", items: [{ value: "5", state: "found" }] },
            {
              kind: "calc",
              left: "3",
              op: "in",
              right: "[5]",
              result: "False",
              verdictText: "parent not killed → skip",
            },
          ],
        },
        {
          title: "Pair (3, 0): is 0 killed?",
          body:
            "`0 in [5]` is False as well - root 0 is not killed, so 3 stays alive.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pid",
              values: [1, 3, 10, 5],
              states: { 1: "active" },
              pointers: [{ name: "pair", index: 1 }],
            },
            {
              kind: "array",
              label: "ppid",
              values: [3, 0, 5, 3],
              states: { 1: "active" },
            },
            { kind: "stack", label: "killed", items: [{ value: "5", state: "found" }] },
            {
              kind: "calc",
              left: "0",
              op: "in",
              right: "[5]",
              result: "False",
              verdictText: "parent not killed → skip",
            },
          ],
        },
        {
          title: "Pair (10, 5): parent 5 IS killed",
          body:
            "Now `5 in [5]` is True. Before adding, also check the child: `10 in [5]` is False - 10 is not killed yet. Both halves of the condition hold.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pid",
              values: [1, 3, 10, 5],
              states: { 2: "active" },
              pointers: [{ name: "pair", index: 2 }],
            },
            {
              kind: "array",
              label: "ppid",
              values: [3, 0, 5, 3],
              states: { 2: "active" },
            },
            { kind: "stack", label: "killed", items: [{ value: "5", state: "found" }] },
            {
              kind: "calc",
              left: "5",
              op: "in",
              right: "[5]",
              result: "True",
              verdict: "match",
              verdictText: "parent killed",
            },
            { kind: "vars", items: [{ name: "10 in killed", value: "False" }] },
          ],
        },
        {
          title: "Append 10",
          body:
            "`killed.append(10)` → `[5, 10]`, and `changed = True` keeps the outer loop alive for another pass.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "pid",
              values: [1, 3, 10, 5],
              states: { 2: "found" },
              pointers: [{ name: "pair", index: 2 }],
            },
            {
              kind: "stack",
              label: "killed",
              items: [{ value: "5" }, { value: "10", state: "active" }],
              topLabel: "new",
            },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "active" }] },
          ],
        },
        {
          title: "Pair (5, 3): 3 not killed → skip",
          body:
            "The last pair checks 5's own parent, 3: `3 in [5, 10]` is False. No change.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pid",
              values: [1, 3, 10, 5],
              states: { 3: "active" },
              pointers: [{ name: "pair", index: 3 }],
            },
            {
              kind: "array",
              label: "ppid",
              values: [3, 0, 5, 3],
              states: { 3: "active" },
            },
            { kind: "stack", label: "killed", items: [{ value: "5" }, { value: "10", state: "found" }] },
            {
              kind: "calc",
              left: "3",
              op: "in",
              right: "[5, 10]",
              result: "False",
              verdictText: "parent not killed → skip",
            },
          ],
        },
        {
          title: "Second pass adds nothing → exit",
          body:
            "`changed` resets to False, every pair is re-checked, and no new process qualifies: 10's parent is already handled and 10 itself is already in the list. `changed` stays False, so `while changed` ends.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "killed", items: [{ value: "5" }, { value: "10" }] },
            { kind: "vars", items: [{ name: "changed", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Return [5, 10]",
          body:
            "Every pass rescans all n pairs and up to n passes can run, hence O(n²). The result is the whole killed set - order is not part of the contract.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "[5, 10]", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "children-dfs",
      name: "Children map + DFS",
      tagline: "Build parent → children once, then recurse from kill.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "children = {}",
        "for p, parent in zip(pid, ppid):",
        "    children.setdefault(parent, []).append(p)",
        "result = []",
        "def dfs(p):",
        "    result.append(p)",
        "    for child in children.get(p, []):",
        "        dfs(child)",
        "dfs(kill)",
        "return result",
      ],
      code: `def kill_process(pid, ppid, kill):
    children = {}
    for p, parent in zip(pid, ppid):
        children.setdefault(parent, []).append(p)
    result = []
    def dfs(p):
        result.append(p)
        for child in children.get(p, []):
            dfs(child)
    dfs(kill)
    return result`,
      steps: [
        {
          title: "Pair (1, 3): children[3] = [1]",
          body:
            "The tree view: group processes by their parent. For `p = 1, parent = 3`, append 1 to `children[3]`.\n\nOnce the map is complete, killing is just walking down from `kill`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "pid",
              values: [1, 3, 10, 5],
              states: { 0: "active" },
              pointers: [{ name: "pair", index: 0 }],
            },
            {
              kind: "array",
              label: "ppid",
              values: [3, 0, 5, 3],
              states: { 0: "active" },
            },
            { kind: "hash", label: "children", entries: [{ key: "3", value: "[1]", state: "new" }] },
          ],
        },
        {
          title: "Pair (3, 0): children[0] = [3]",
          body:
            "`parent = 0` gets its first child: 3. Root 0 now points into the tree.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "pid",
              values: [1, 3, 10, 5],
              states: { 1: "active" },
              pointers: [{ name: "pair", index: 1 }],
            },
            {
              kind: "array",
              label: "ppid",
              values: [3, 0, 5, 3],
              states: { 1: "active" },
            },
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "3", value: "[1]" },
                { key: "0", value: "[3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair (10, 5): children[5] = [10]",
          body:
            "10's parent is 5 - the process we are about to kill. Record `children[5] = [10]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "pid",
              values: [1, 3, 10, 5],
              states: { 2: "active" },
              pointers: [{ name: "pair", index: 2 }],
            },
            {
              kind: "array",
              label: "ppid",
              values: [3, 0, 5, 3],
              states: { 2: "active" },
            },
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "3", value: "[1]" },
                { key: "0", value: "[3]" },
                { key: "5", value: "[10]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair (5, 3): children[3] = [1, 5]",
          body:
            "Last pair: 5 is also a child of 3, so the list grows to `[1, 5]`. The map is complete: `{3: [1, 5], 0: [3], 5: [10]}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "pid",
              values: [1, 3, 10, 5],
              states: { 3: "active" },
              pointers: [{ name: "pair", index: 3 }],
            },
            {
              kind: "array",
              label: "ppid",
              values: [3, 0, 5, 3],
              states: { 3: "active" },
            },
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "3", value: "[1, 5]", state: "found" },
                { key: "0", value: "[3]" },
                { key: "5", value: "[10]" },
              ],
            },
          ],
        },
        {
          title: "dfs(5): kill 5 first",
          body:
            "Call `dfs(kill) = dfs(5)`. It appends 5 to `result` before looking at children - a process is always killed before its descendants.\n\nThe `frames` widget shows the call stack, current call on top.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(5)", args: "p = 5", state: "active" }],
            },
            { kind: "stack", label: "result", items: [{ value: "5", state: "active" }], topLabel: "last" },
          ],
        },
        {
          title: "children.get(5) = [10] → recurse",
          body:
            "Look up 5's children: `[10]`. The child is read from the map **before** the call, so we know exactly why `dfs(10)` runs next. `dfs(5)` pauses while its child is processed.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "3", value: "[1, 5]" },
                { key: "0", value: "[3]" },
                { key: "5", value: "[10]", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(10)", args: "p = 10", state: "active" },
                { name: "dfs(5)", args: "p = 5", state: "waiting" },
              ],
            },
            { kind: "stack", label: "result", items: [{ value: "5", state: "found" }] },
          ],
        },
        {
          title: "dfs(10): append 10, no children → return",
          body:
            "10 is appended: `result = [5, 10]`. Then `children.get(10, [])` is `[]`, the loop body never runs, and the call returns. 5's loop is done too, so the whole recursion unwinds.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(10)", args: "p = 10", state: "returning" },
                { name: "dfs(5)", args: "p = 5", state: "waiting" },
              ],
            },
            {
              kind: "stack",
              label: "result",
              items: [{ value: "5" }, { value: "10", state: "found" }],
              topLabel: "last",
            },
          ],
        },
        {
          title: "Return result = [5, 10]",
          body:
            "Each process is appended exactly once and each child is visited once: O(n) time. The map and the recursion hold O(n) entries.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "result",
              items: [{ value: "5" }, { value: "10" }],
            },
            { kind: "answer", label: "return", value: "[5, 10]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "children-bfs",
      name: "Children map + BFS",
      tagline: "Same map, but a queue kills processes level by level instead of depth first.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "children = {}",
        "for p, parent in zip(pid, ppid):",
        "    children[parent].append(p)",
        "result, queue = [], deque([kill])",
        "while queue:",
        "    p = queue.popleft()",
        "    result.append(p)",
        "    queue.extend(children.get(p, []))",
        "return result",
      ],
      code: `from collections import deque
def kill_process(pid, ppid, kill):
    children = {}
    for p, parent in zip(pid, ppid):
        children.setdefault(parent, []).append(p)
    result = []
    queue = deque([kill])
    while queue:
        p = queue.popleft()
        result.append(p)
        queue.extend(children.get(p, []))
    return result`,
      steps: [
        {
          title: "Build parent → children",
          body:
            "Same grouping loop as the DFS version - four pairs fill the map:\n\n`{3: [1, 5], 0: [3], 5: [10]}`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "3", value: "[1, 5]" },
                { key: "0", value: "[3]" },
                { key: "5", value: "[10]" },
              ],
            },
          ],
        },
        {
          title: "queue = deque([5])",
          body:
            "BFS keeps a FIFO queue. It starts with the process to kill; the front of the queue is at index 0.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [5],
              pointers: [{ name: "front", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "stack", label: "result", items: [] },
          ],
        },
        {
          title: "Pop 5 → result [5]",
          body:
            "`while queue` sees one item. `popleft()` removes 5 from the front and it is appended to `result`. The queue is empty again for a moment.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "queue", values: [], caption: "empty after popleft" },
            { kind: "stack", label: "result", items: [{ value: "5", state: "active" }], topLabel: "last" },
            { kind: "vars", items: [{ name: "p", value: "5" }] },
          ],
        },
        {
          title: "children.get(5) = [10] → enqueue",
          body:
            "Look up the children of 5: `[10]`. The child is computed **before** it is enqueued - `queue.extend([10])` puts it at the back.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "3", value: "[1, 5]" },
                { key: "0", value: "[3]" },
                { key: "5", value: "[10]", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: [10],
              pointers: [{ name: "front", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "stack", label: "result", items: [{ value: "5", state: "found" }] },
          ],
        },
        {
          title: "Pop 10 → result [5, 10]",
          body:
            "The loop runs again: 10 leaves the queue and joins `result`. Then `children.get(10, [])` is `[]` - nothing is enqueued.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "queue", values: [], caption: "empty after popleft" },
            {
              kind: "stack",
              label: "result",
              items: [{ value: "5" }, { value: "10", state: "active" }],
              topLabel: "last",
            },
            { kind: "vars", items: [{ name: "p", value: "10" }] },
          ],
        },
        {
          title: "Queue empty → return [5, 10]",
          body:
            "`while queue` fails on the empty queue, so the loop ends and `result` is returned. Every process enters and leaves the queue once: O(n) time.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [],
              caption: "empty - BFS finished",
            },
            { kind: "answer", label: "return", value: "[5, 10]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
