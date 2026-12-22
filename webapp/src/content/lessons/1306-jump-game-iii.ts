import type { Lesson } from "../../lib/types";

export const jumpGameIII: Lesson = {
  question: 1306,
  statement:
    "Given an array of non-negative integers `arr` and a `start` index, you can jump from index `i` to `i - arr[i]` or `i + arr[i]` as long as the landing index stays inside the array. Return `true` if you can reach any index `i` where `arr[i] == 0`.",
  example: {
    input: "arr = [4,2,3,0,3,1,2], start = 5",
    output: "true",
    explanation: "5 → 4 → 1 → 3, and arr[3] = 0. (The same array with start = 0 is also true: 0 → 4 → 1 → 3.)",
  },
  tags: ["Array", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "dfs-recursive",
      name: "DFS (recursion + seen)",
      tagline: "Follow one jump at a time, remembering every index you have already stood on.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dfs(i):",
        "    if i outside the array or i in seen: return False",
        "    if arr[i] == 0: return True",
        "    seen.add(i)",
        "    return dfs(i - arr[i]) or dfs(i + arr[i])",
        "return dfs(start)",
      ],
      code: `def can_reach(arr, start):
    seen = set()
    def dfs(i):
        if i < 0 or i >= len(arr) or i in seen:
            return False
        if arr[i] == 0:
            return True
        seen.add(i)
        return dfs(i - arr[i]) or dfs(i + arr[i])
    return dfs(start)`,
      steps: [
        {
          title: "Start the walk at 5",
          body:
            "From index `i` there are at most two moves: `i - arr[i]` and `i + arr[i]`. A recursive helper `dfs(i)` explores one index, and the very first call is `dfs(5)`.\n\nEvery call starts with the same two escape hatches: the index must be inside `0..6`, and it must not have been seen before.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "i = 5", state: "active" }] },
          ],
        },
        {
          title: "arr[5] = 1, not zero",
          body:
            "Index 5 holds 1, so this is not a target - keep searching.\n\nA target is any cell holding 0. This array has exactly one, at index 3, but we have not found it yet.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "vars", items: [{ name: "arr[5]", value: "1" }, { name: "is zero?", value: "no" }] },
          ],
        },
        {
          title: "Mark 5, branch to 4 and 6",
          body:
            "Mark 5 as seen so no later jump can loop back into it, then try both jumps: `5 - 1 = 4` and `5 + 1 = 6`.\n\nThe `or` explores the left jump first, so the next call is `dfs(4)`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [
                { from: 5, to: 4, label: "5 − 1", tone: "mint" },
                { from: 5, to: 6, label: "5 + 1", tone: "amber" },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i = 4", state: "active" },
                { name: "dfs", args: "i = 5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(4): jump 3 from here",
          body:
            "4 is inside the array and unseen. `arr[4] = 3` is not zero either, so mark 4 and compute its jumps: `4 - 3 = 1` and `4 + 3 = 7`.\n\nIndex 7 is outside the array - that branch will die on the range check - so the left jump `dfs(1)` goes first.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 4, to: 1, label: "4 − 3", tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "3",
              result: "7",
              verdict: "too-big",
              verdictText: "7 ≥ len(arr) → outside",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i = 1", state: "active" },
                { name: "dfs", args: "i = 4", state: "waiting" },
                { name: "dfs", args: "i = 5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1): jump 2 from here",
          body:
            "`arr[1] = 2`, still not zero. Mark 1 and compute `1 - 2 = -1` and `1 + 2 = 3`.\n\n-1 is outside the array, but the code does not know that yet: the `or` simply calls `dfs(-1)` next and lets the range check reject it.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "visited", 1: "active", 3: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "2",
              result: "-1",
              verdict: "too-small",
              verdictText: "-1 < 0 → outside",
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i = -1", state: "active" },
                { name: "dfs", args: "i = 1", state: "waiting" },
                { name: "dfs", args: "i = 4", state: "waiting" },
                { name: "dfs", args: "i = 5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(-1) returns False",
          body:
            "The range check fires immediately: `i < 0`, so the call returns `False` without touching the array.\n\nThat `False` is the left half of the `or` in `dfs(1)`, so the right half - `dfs(3)` - is tried next.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "visited", 1: "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "-1", state: "muted" }, { name: "in range?", value: "no", state: "muted" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i = -1", state: "returning" },
                { name: "dfs", args: "i = 1", state: "active" },
                { name: "dfs", args: "i = 4", state: "waiting" },
                { name: "dfs", args: "i = 5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(3): arr[3] = 0 → True",
          body:
            "3 is in range and unseen, and `arr[3] = 0` - a target. Return `True` immediately, without any further jumps.\n\nThe `or` chain passes that True up through `dfs(1)`, `dfs(4)` and `dfs(5)`, so the whole problem answers true.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "visited", 1: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
              caption: "the only 0 in the array",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i = 3", state: "returning" },
                { name: "dfs", args: "i = 1", state: "returning" },
                { name: "dfs", args: "i = 4", state: "returning" },
                { name: "dfs", args: "i = 5", state: "returning" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "5 → 4 → 1 → 3, and arr[3] = 0" },
          ],
        },
      ],
    },
    {
      id: "bfs-queue",
      name: "BFS (queue + seen)",
      tagline: "Explore all jumps at distance 1, then 2, ... - the first 0 you pop is the answer.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "q = deque([start])",
        "seen = {start}",
        "while q:",
        "    i = q.popleft()",
        "    if arr[i] == 0: return True",
        "    for j in (i - arr[i], i + arr[i]):",
        "        if 0 <= j < len(arr) and j not in seen:",
        "            seen.add(j)",
        "            q.append(j)",
        "return False",
      ],
      code: `from collections import deque
def can_reach(arr, start):
    q, seen = deque([start]), {start}
    while q:
        i = q.popleft()
        if arr[i] == 0:
            return True
        for j in (i - arr[i], i + arr[i]):
            if 0 <= j < len(arr) and j not in seen:
                seen.add(j)
                q.append(j)
    return False`,
      steps: [
        {
          title: "Queue starts with 5",
          body:
            "BFS keeps a queue of indexes to visit and a set of indexes already scheduled. Both start with `start = 5`.\n\nBecause 5 is marked seen immediately, no jump can ever enqueue it twice.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "active" },
              pointers: [{ name: "start", index: 5 }],
            },
            {
              kind: "array",
              label: "queue",
              values: [5],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "5", value: "yes", state: "new" }] },
          ],
        },
        {
          title: "Pop 5 · arr[5] = 1",
          body:
            "The front of the queue is 5, so pop it: `i = 5`.\n\n`arr[5] = 1` is not zero, so 5 is not a target and we expand it instead.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "array", label: "queue", values: [], caption: "5 was just popped" },
            { kind: "vars", items: [{ name: "i", value: "5" }, { name: "arr[i]", value: "1" }] },
          ],
        },
        {
          title: "5 offers 4 and 6",
          body:
            "Compute both jumps: `5 - 1 = 4` and `5 + 1 = 6`. Both land inside `0..6`, and neither is in `seen`.\n\nSo both join the queue and the seen set, in that order.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "active", 6: "active" },
              connectors: [
                { from: 5, to: 4, label: "5 − 1", tone: "mint" },
                { from: 5, to: 6, label: "5 + 1", tone: "amber" },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "array",
              label: "queue",
              values: [4, 6],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 4 · arr[4] = 3",
          body:
            "Next in line is 4. `arr[4] = 3`, not zero, so expand it as well.\n\nThe queue now holds only 6.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "array", label: "queue", values: [6], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "i", value: "4" }, { name: "arr[i]", value: "3" }] },
          ],
        },
        {
          title: "4 offers 1, rejects 7",
          body:
            "`4 - 3 = 1` is inside and new → enqueue. `4 + 3 = 7` is not a valid index (`7 >= len(arr)`), so it is dropped right there.\n\nQueue: `[6, 1]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "visited", 1: "active" },
              connectors: [{ from: 4, to: 1, label: "4 − 3", tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "3",
              result: "7",
              verdict: "too-big",
              verdictText: "7 ≥ len(arr) → skip",
            },
            { kind: "array", label: "queue", values: [6, 1], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop 6 · arr[6] = 2",
          body:
            "Pop 6. `arr[6] = 2`, not zero, so expand it too.\n\nQueue: `[1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "array", label: "queue", values: [1], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "i", value: "6" }, { name: "arr[i]", value: "2" }] },
          ],
        },
        {
          title: "6 offers nothing",
          body:
            "`6 - 2 = 4` is already in `seen`, and `6 + 2 = 8` is outside the array. Nothing is enqueued.\n\nThis is exactly why the seen set matters: without it, 4 would be queued again and the search could loop forever.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "visited", 6: "visited" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "6", op: "−", right: "2", result: "4", verdictText: "4 is already seen" },
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "2",
              result: "8",
              verdict: "too-big",
              verdictText: "8 ≥ len(arr) → skip",
            },
            { kind: "array", label: "queue", values: [1], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop 1 · arr[1] = 2",
          body:
            "Pop 1. `arr[1] = 2`, not zero - expand once more.\n\nThe queue is momentarily empty; whatever 1 adds next will be the last node to process.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "visited", 6: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "queue", values: [], caption: "empty after the pop" },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "arr[i]", value: "2" }] },
          ],
        },
        {
          title: "1 offers 3, rejects -1",
          body:
            "`1 - 2 = -1` is outside on the left → skip. `1 + 2 = 3` is inside and new → enqueue.\n\nQueue: `[3]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "visited", 6: "visited", 1: "visited", 3: "active" },
              connectors: [{ from: 1, to: 3, label: "1 + 2", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "2",
              result: "-1",
              verdict: "too-small",
              verdictText: "-1 < 0 → skip",
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "array", label: "queue", values: [3], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop 3 · arr[3] = 0 → True",
          body:
            "Pop 3 and check its value: `arr[3] = 0`. Found the target - return `True` immediately.\n\nEvery index entered the queue at most once, so the whole search touched at most n indexes.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why BFS is the natural fit",
            text: "This is really a graph over indexes. BFS explores it level by level with the same O(n) bound as DFS, but it finds the closest zero first.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [4, 2, 3, 0, 3, 1, 2],
              states: { 5: "visited", 4: "visited", 6: "visited", 1: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "array", label: "queue", values: [] },
            { kind: "answer", label: "return", value: "true", sub: "reached index 3, where arr[3] = 0" },
          ],
        },
      ],
    },
    {
      id: "in-place-marking",
      name: "Mark visited in place",
      tagline: "Flip every visited value negative - the array itself becomes the seen set.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "stack = [start]",
        "arr[start] = -arr[start]          # negative = visited",
        "while stack:",
        "    i = stack.pop()",
        "    jump = -arr[i]",
        "    if jump == 0: return True",
        "    for j in (i - jump, i + jump):",
        "        if 0 <= j < len(arr) and arr[j] >= 0:",
        "            arr[j] = -arr[j]",
        "            stack.append(j)",
        "return False",
      ],
      code: `def can_reach(arr, start):
    stack = [start]
    arr[start] = -arr[start]
    while stack:
        i = stack.pop()
        jump = -arr[i]
        if jump == 0:
            return True
        for j in (i - jump, i + jump):
            if 0 <= j < len(arr) and arr[j] >= 0:
                arr[j] = -arr[j]
                stack.append(j)
    return False`,
      steps: [
        {
          title: "Push 5 and mark it",
          body:
            "Same graph, same search - only the bookkeeping changes. Instead of a separate `seen` set, a visited value is simply negated in `arr`.\n\nStart by pushing 5 and marking it: `arr[5]` becomes -1. Values are non-negative by the problem statement, so anything negative means visited.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr (mutated)",
              values: [4, 2, 3, 0, 3, -1, 2],
              states: { 5: "active" },
              pointers: [{ name: "start", index: 5 }],
              caption: "negative = already visited",
            },
            { kind: "stack", label: "stack", items: [{ value: "5" }], topLabel: "pop" },
          ],
        },
        {
          title: "Pop 5 · recover the jump",
          body:
            "Pop 5. Its stored value is -1, so the real jump length is `-(-1) = 1`.\n\nThe stack is now empty; the jumps of 5 will refill it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr (mutated)",
              values: [4, 2, 3, 0, 3, -1, 2],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "pop" },
            { kind: "calc", label: "jump = -arr[i]", left: "-1", op: "×", right: "-1", result: "1" },
          ],
        },
        {
          title: "5 pushes 4 and 6",
          body:
            "`5 - 1 = 4` and `5 + 1 = 6`. Both are inside the array and both still hold non-negative values, so both get negated and pushed: `arr[4] = -3`, `arr[6] = -2`.\n\nStack: `[4, 6]` - 6 is on top, so 6 will be popped first.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr (mutated)",
              values: [4, 2, 3, 0, -3, -1, -2],
              states: { 5: "visited", 4: "active", 6: "active" },
              connectors: [
                { from: 5, to: 4, label: "5 − 1", tone: "mint" },
                { from: 5, to: 6, label: "5 + 1", tone: "amber" },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "calc", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "6" }],
              topLabel: "pop",
            },
          ],
        },
        {
          title: "Pop 6 · both jumps die",
          body:
            "Pop 6: `-(-2) = 2`, so its jumps are `6 - 2 = 4` and `6 + 2 = 8`.\n\n`arr[4]` is already -3 (visited), and 8 is outside the array - nothing gets pushed. Stack: `[4]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr (mutated)",
              values: [4, 2, 3, 0, -3, -1, -2],
              states: { 5: "visited", 6: "visited", 4: "compare" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "6", op: "−", right: "2", result: "4", verdictText: "arr[4] = -3 → visited" },
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "2",
              result: "8",
              verdict: "too-big",
              verdictText: "8 ≥ len(arr) → skip",
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "pop" },
          ],
        },
        {
          title: "Pop 4 · pushes 1",
          body:
            "Pop 4: `-(-3) = 3`, so its jumps are `4 - 3 = 1` and `4 + 3 = 7`.\n\n1 is new → `arr[1] = -2` and push. 7 is outside → skip. Stack: `[1]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr (mutated)",
              values: [4, -2, 3, 0, -3, -1, -2],
              states: { 5: "visited", 4: "visited", 1: "active" },
              connectors: [{ from: 4, to: 1, label: "4 − 3", tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "3",
              result: "7",
              verdict: "too-big",
              verdictText: "7 ≥ len(arr) → skip",
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "pop" },
          ],
        },
        {
          title: "Pop 1 · pushes 3",
          body:
            "Pop 1: `-(-2) = 2`, so its jumps are `1 - 2 = -1` (outside) and `1 + 2 = 3`.\n\n`arr[3] = 0` is non-negative, so it is marked `-0` - which is still 0 - and pushed. Stack: `[3]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr (mutated)",
              values: [4, -2, 3, 0, -3, -1, -2],
              states: { 5: "visited", 1: "visited", 3: "active" },
              connectors: [{ from: 1, to: 3, label: "1 + 2", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "2",
              result: "-1",
              verdict: "too-small",
              verdictText: "-1 < 0 → skip",
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "stack", label: "stack", items: [{ value: "3" }], topLabel: "pop" },
          ],
        },
        {
          title: "Pop 3 · jump 0 → True",
          body:
            "Pop 3: `jump = -arr[3] = -0 = 0`. A zero jump means the cell itself is a target, so return `True`.\n\nNo set, no queue - the array remembered everything, which is why the extra space is O(1).",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why -0 is harmless",
            text: "A zero cell is never really marked: negating 0 leaves 0. That is fine, because jump == 0 is exactly the test that returns True.",
          },
          visual: [
            {
              kind: "array",
              label: "arr (mutated)",
              values: [4, -2, 3, 0, -3, -1, -2],
              states: { 5: "visited", 1: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "pop" },
            { kind: "answer", label: "return", value: "true", sub: "arr[3] = 0 → jump 0" },
          ],
        },
      ],
    },
  ],
};
