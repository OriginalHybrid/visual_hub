import type { Lesson } from "../../lib/types";

const roomKeys = ["[1]", "[2]", "[3]", "[]"];

export const keysAndRooms: Lesson = {
  question: 841,
  statement:
    "There are `n` rooms labeled `0` to `n-1`, and every room is locked except room `0`. `rooms[i]` lists the keys inside room `i`, and a key `v` opens room `v`. Starting from room `0`, return `true` if every room can be visited.",
  example: {
    input: "rooms = [[1],[2],[3],[]]",
    output: "true",
    explanation: "Room 0 holds key 1, room 1 holds key 2, room 2 holds key 3 - each room unlocks the next, so all four are reachable.",
  },
  tags: ["Graph", "BFS", "DFS"],
  approaches: [
    {
      id: "bfs-queue",
      name: "BFS with a queue",
      tagline: "Collect keys level by level - every key found is enqueued exactly once.",
      time: "O(n + e)",
      space: "O(n)",
      pseudocode: [
        "visited = {0}, queue = [0]",
        "while queue is not empty:",
        "    room = queue.pop_front()",
        "    for key in rooms[room]:",
        "        if key not in visited:",
        "            visited.add(key)",
        "            queue.append(key)",
        "return len(visited) == len(rooms)",
      ],
      code: `from collections import deque
def can_visit_all_rooms(rooms):
    visited = {0}
    queue = deque([0])
    while queue:
        room = queue.popleft()
        for key in rooms[room]:
            if key not in visited:
                visited.add(key)
                queue.append(key)
    return len(visited) == len(rooms)`,
      steps: [
        {
          title: "Start: only room 0 is open",
          body:
            "Room 0 needs no key, so it is where we begin: `visited = {0}` and the queue holds `[0]`.\n\nThe queue is the frontier - rooms we hold a key for but have not entered yet.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "rooms",
              values: roomKeys,
              states: { 0: "active" },
              caption: "rooms[i] = keys inside room i",
            },
            { kind: "hash", label: "visited", entries: [{ key: "0", value: "✓", state: "active" }] },
            { kind: "array", label: "queue", values: [0], caption: "front → back" },
          ],
        },
        {
          title: "Pop 0, read its keys: [1]",
          body:
            "`popleft()` removes the front room - the queue is empty again - and `rooms[0] = [1]` gives us one key: `1`.\n\nHold the key: the next line decides what it opens.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rooms",
              values: roomKeys,
              states: { 0: "visited" },
              pointers: [{ name: "reading", index: 0 }],
            },
            { kind: "array", label: "queue", values: [], caption: "front → back" },
            {
              kind: "vars",
              items: [
                { name: "room", value: "0" },
                { name: "key", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Key 1 → unlock room 1",
          body:
            "Check `1` against `visited`: it is not there, so room 1 is reachable now. Add it and enqueue it - `visited = {0,1}`, `queue = [1]`.\n\nMarking at discovery (not at entry) guarantees each room is queued at most once.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rooms",
              values: roomKeys,
              states: { 0: "visited", 1: "found" },
            },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓", state: "found" },
              ],
            },
            { kind: "array", label: "queue", values: [1], caption: "front → back" },
            { kind: "vars", items: [{ name: "1 in visited?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Pop 1, read its keys: [2]",
          body: "Pop the front - room 1 - and read `rooms[1] = [2]`. Another single key.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rooms",
              values: roomKeys,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "reading", index: 1 }],
            },
            { kind: "array", label: "queue", values: [], caption: "front → back" },
            {
              kind: "vars",
              items: [
                { name: "room", value: "1" },
                { name: "key", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Key 2 → unlock room 2",
          body:
            "`2` is not in `visited`: add it and enqueue it. `visited = {0,1,2}`, `queue = [2]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rooms",
              values: roomKeys,
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "found" },
              ],
            },
            { kind: "array", label: "queue", values: [2], caption: "front → back" },
            { kind: "vars", items: [{ name: "2 in visited?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Pop 2, read its keys: [3]",
          body: "Pop room 2: `rooms[2] = [3]`. Key 3 is the last new room.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rooms",
              values: roomKeys,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "reading", index: 2 }],
            },
            { kind: "array", label: "queue", values: [], caption: "front → back" },
            {
              kind: "vars",
              items: [
                { name: "room", value: "2" },
                { name: "key", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Key 3 → unlock room 3",
          body:
            "Add 3 and enqueue it. Now `visited = {0,1,2,3}` - a key exists for every room - and `queue = [3]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rooms",
              values: roomKeys,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓", state: "found" },
              ],
            },
            { kind: "array", label: "queue", values: [3], caption: "front → back" },
            { kind: "vars", items: [{ name: "3 in visited?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Pop 3: no keys",
          body:
            "Room 3 is empty (`rooms[3] = []`) and popping it leaves the queue empty - the `while` loop has nothing left to process.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rooms",
              values: roomKeys,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "reading", index: 3 }],
            },
            { kind: "array", label: "queue", values: [], caption: "front → back" },
            { kind: "vars", items: [{ name: "room", value: "3" }, { name: "keys", value: "[]" }] },
          ],
        },
        {
          title: "4 == 4 → return true",
          body:
            "`len(visited) = 4` and `len(rooms) = 4`, so the comparison is True: every room was reachable.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "✓", state: "found" },
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓", state: "found" },
                { key: "3", value: "✓", state: "found" },
              ],
            },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "all rooms reached" },
            { kind: "answer", label: "return", value: "true", sub: "one key per room, no dead ends" },
          ],
        },
      ],
    },
    {
      id: "dfs-stack",
      name: "DFS with a stack",
      tagline: "Same key collection, but the newest key is explored first - and we can return early.",
      time: "O(n + e)",
      space: "O(n)",
      pseudocode: [
        "visited = {0}, stack = [0]",
        "while stack is not empty:",
        "    room = stack.pop()",
        "    for key in rooms[room]:",
        "        if key not in visited:",
        "            visited.add(key)",
        "            if len(visited) == len(rooms): return True",
        "            stack.append(key)",
        "return len(visited) == len(rooms)",
      ],
      code: `def can_visit_all_rooms(rooms):
    visited = {0}
    stack = [0]
    while stack:
        room = stack.pop()
        for key in rooms[room]:
            if key not in visited:
                visited.add(key)
                if len(visited) == len(rooms):
                    return True
                stack.append(key)
    return len(visited) == len(rooms)`,
      steps: [
        {
          title: "Stack: last key in, first out",
          body:
            "Same key collection, different container: a stack. `visited = {0}` and `stack = [0]`.\n\n`pop()` takes from the end, so the most recently found key is explored first.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "rooms", values: roomKeys, states: { 0: "active" }, caption: "rooms[i] = keys inside room i" },
            { kind: "hash", label: "visited", entries: [{ key: "0", value: "✓", state: "active" }] },
            { kind: "stack", label: "stack", items: [{ value: "0", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 0 → key 1",
          body: "Pop the top - room 0 - and read `rooms[0] = [1]`. The stack is empty again, and key 1 is in hand.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "rooms", values: roomKeys, states: { 0: "visited" }, pointers: [{ name: "reading", index: 0 }] },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "room", value: "0" }, { name: "key", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Add 1, size 2 ≠ 4, push",
          body:
            "`1` is not visited, so `visited.add(1)` makes the set `{0,1}`. Then the early-exit check: `2 == 4` is False, so push 1. `stack = [1]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "found" }], topLabel: "top" },
            { kind: "calc", left: "2", op: "==", right: "4", result: "False" },
          ],
        },
        {
          title: "Pop 1 → key 2",
          body: "Pop room 1 and read `rooms[1] = [2]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "rooms", values: roomKeys, states: { 0: "visited", 1: "active" }, pointers: [{ name: "reading", index: 1 }] },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "room", value: "1" }, { name: "key", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Add 2, size 3 ≠ 4, push",
          body: "`visited = {0,1,2}` and `3 == 4` is False, so push 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "2", state: "found" }], topLabel: "top" },
            { kind: "calc", left: "3", op: "==", right: "4", result: "False" },
          ],
        },
        {
          title: "Pop 2 → key 3",
          body: "Pop room 2 and read `rooms[2] = [3]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "rooms", values: roomKeys, states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "reading", index: 2 }] },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "room", value: "2" }, { name: "key", value: "3", state: "active" }] },
          ],
        },
        {
          title: "4 == 4 → return True",
          body:
            "Adding 3 makes `visited = {0,1,2,3}` - size 4 equals the number of rooms - so the function returns True immediately, before pushing 3.\n\nThat early exit is the only real difference from the BFS version: both visit each reachable room at most once, but DFS can stop the moment the last room is found.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "✓", state: "found" },
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓", state: "found" },
                { key: "3", value: "✓", state: "found" },
              ],
            },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "every room reached" },
            { kind: "answer", label: "return", value: "true", sub: "stopped before the stack drained" },
          ],
        },
      ],
    },
    {
      id: "dfs-recursive",
      name: "Recursive DFS",
      tagline: "Let the call stack do the bookkeeping - one function call per key.",
      time: "O(n + e)",
      space: "O(n)",
      pseudocode: [
        "visited = set()",
        "def dfs(room):",
        "    if room in visited: return",
        "    visited.add(room)",
        "    for key in rooms[room]:",
        "        dfs(key)",
        "dfs(0)",
        "return len(visited) == len(rooms)",
      ],
      code: `def can_visit_all_rooms(rooms):
    visited = set()
    def dfs(room):
        if room in visited:
            return
        visited.add(room)
        for key in rooms[room]:
            dfs(key)
    dfs(0)
    return len(visited) == len(rooms)`,
      steps: [
        {
          title: "dfs(0): mark room 0",
          body:
            "Call `dfs(0)`. Room 0 is not in `visited` (still empty), so the guard does not fire: add 0 and loop over its keys.\n\nThe frames widget shows the call stack - the running call on top, its callers below.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "rooms", values: roomKeys, states: { 0: "visited" }, caption: "rooms[i] = keys inside room i" },
            { kind: "hash", label: "visited", entries: [{ key: "0", value: "✓", state: "found" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", args: "rooms[0] = [1]", state: "active" }] },
          ],
        },
        {
          title: "Key 1 → dfs(1)",
          body:
            "`rooms[0] = [1]`, so call `dfs(1)`. Inside, 1 is not visited either: mark it and follow its key `2`.\n\nThe guard `if room in visited: return` is what would stop a cycle - in this example every key is new.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "rooms", values: roomKeys, states: { 0: "visited", 1: "visited" } },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "1 not visited → mark", state: "active" },
                { name: "dfs(0)", args: "paused at key 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Key 2 → dfs(2)",
          body: "`rooms[1] = [2]` calls `dfs(2)`: mark 2 and follow key 3. Three frames are now alive.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "rooms", values: roomKeys, states: { 0: "visited", 1: "visited", 2: "visited" } },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "2 not visited → mark", state: "active" },
                { name: "dfs(1)", args: "paused at key 2", state: "waiting" },
                { name: "dfs(0)", args: "paused at key 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Key 3 → dfs(3)",
          body: "`rooms[2] = [3]` calls `dfs(3)`: mark 3. Now every room is in `visited`, four frames deep.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "rooms", values: roomKeys, states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" } },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "3 not visited → mark", state: "active" },
                { name: "dfs(2)", args: "paused at key 3", state: "waiting" },
                { name: "dfs(1)", args: "paused at key 2", state: "waiting" },
                { name: "dfs(0)", args: "paused at key 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(3): no keys → return",
          body:
            "`rooms[3] = []`, so the loop body never runs and `dfs(3)` returns. Its caller `dfs(2)` has no more keys either, so it returns too - the stack unwinds frame by frame.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "rooms[3] = [] → return", state: "returning" },
                { name: "dfs(2)", args: "no more keys", state: "waiting" },
                { name: "dfs(1)", args: "no more keys", state: "waiting" },
                { name: "dfs(0)", args: "no more keys", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwound: 4 == 4 → true",
          body:
            "Every frame returned and `visited` holds all four rooms.\n\n`len(visited) == len(rooms)` is `4 == 4` → True.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "frames", label: "call stack", frames: [] },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "all rooms reached" },
            { kind: "answer", label: "return", value: "true", sub: "O(n + e) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
