import type { Lesson } from "../../lib/types";

export const binaryTreeZigzagLevelOrder: Lesson = {
  question: 103,
  statement:
    "Given the `root` of a binary tree, return its zigzag level order traversal: the values of level 0 left to right, level 1 right to left, level 2 left to right, and so on, alternating.",
  example: {
    input: "root = [3, 9, 20, null, null, 15, 7]",
    output: "[[3], [20, 9], [15, 7]]",
    explanation: "Level 1 is read right to left, so [9, 20] becomes [20, 9].",
  },
  tags: ["Tree", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "bfs-then-reverse",
      name: "BFS then reverse odd rows",
      tagline: "Build normal level order first; reverse every row with an odd index at the end.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result, current = [], [root]",
        "while current:",
        "    next_level, vals = [], []",
        "    for node in current:",
        "        vals.append(node.val)",
        "        next_level += children of node",
        "    reverse = len(result) % 2 == 1",
        "    result.append(vals[::-1] if reverse else vals)",
        "    current = next_level",
        "return result",
      ],
      code: `def zigzag_level_order(root):
    if root is None:
        return []
    result, current = [], [root]
    while current:
        next_level, vals = [], []
        for node in current:
            vals.append(node.val)
            if node.left:
                next_level.append(node.left)
            if node.right:
                next_level.append(node.right)
        result.append(vals[::-1] if len(result) % 2 else vals)
        current = next_level
    return result`,
      steps: [
        {
          title: "Level 0 starts with the root",
          body:
            "This is the plain level-order walk with one extra rule: the order inside a row depends on its row index.\n\n`current` holds the nodes of the level being read; `result` holds the rows already finished. The tree: 3 is the root, its children are 9 and 20, and 20 has children 15 and 7.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 3 · 9 20 · 15 7",
            },
            {
              kind: "hash",
              label: "current (nodes of this level)",
              entries: [{ key: "0", value: "3", state: "active" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Collect values [3], queue [9, 20]",
          body:
            "For each node in `current`: take its value and put its children into `next_level`.\n\nLevel 0 has one node, so `vals = [3]` and `next_level = [9, 20]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "compare" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "vals", value: "[3]" },
                { name: "next_level", value: "[9, 20]" },
              ],
            },
          ],
        },
        {
          title: "len(result) = 0 → even → keep order",
          body:
            "Level 0 is read left to right. Compute the parity first: `0 % 2 = 0`, even - so the row will be appended unchanged.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "reverse this level?", left: "0", op: "%", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[]" },
                { name: "reverse?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Append [3] → [[3]]",
          body:
            "`result.append([3])` stores the row, and `current = [9, 20]` moves the walk down one level.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[3]],
              states: { "0,0": "found" },
              caption: "one row per level",
            },
            {
              kind: "hash",
              label: "current",
              entries: [
                { key: "0", value: "9" },
                { key: "1", value: "20" },
              ],
            },
          ],
        },
        {
          title: "Level 1: vals [9, 20], next [15, 7]",
          body:
            "Node 9 has no children; node 20 contributes 15 and 7 in that order. So `next_level = [15, 7]` while `vals` was collected left to right: `[9, 20]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "vals", value: "[9, 20]" },
                { name: "next_level", value: "[15, 7]" },
              ],
            },
          ],
        },
        {
          title: "len(result) = 1 → odd → reverse",
          body:
            "`1 % 2 = 1`: this row must be read right to left. The values were collected left to right, so they will be reversed before appending: `[20, 9]`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "vals", value: "[9, 20]" },
                { name: "reverse?", value: "yes", state: "active" },
                { name: "row to append", value: "[20, 9]" },
              ],
            },
          ],
        },
        {
          title: "Append [20, 9] → [[3], [20, 9]]",
          body:
            "The reversed row lands in the result, and `current` moves to `[15, 7]`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[3], [20, 9]],
              states: { "1,0": "found", "1,1": "found" },
            },
            {
              kind: "hash",
              label: "current",
              entries: [
                { key: "0", value: "15" },
                { key: "1", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Level 2: vals [15, 7], 2 % 2 = 0 → keep",
          body:
            "Neither 15 nor 7 has children, so `next_level` is empty. Parity is even again, so the row is appended as collected: `[[3], [20, 9], [15, 7]]`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "%", right: "2", result: "0" },
            {
              kind: "matrix",
              label: "result",
              rows: [[3], [20, 9], [15, 7]],
              states: { "2,0": "found", "2,1": "found" },
            },
            { kind: "hash", label: "current", entries: [], emptyHint: "empty → loop ends" },
          ],
        },
        {
          title: "Return the zigzag rows",
          body:
            "Each level is collected once and reversed at most once: O(n) time. This is exactly what the reference solution does with its ternary on the row index.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "result", rows: [[3], [20, 9], [15, 7]] },
            {
              kind: "answer",
              label: "return",
              value: "[[3], [20, 9], [15, 7]]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "deque-direction",
      name: "Deque + direction flag",
      tagline: "Build each row in a deque: append on even levels, appendleft on odd ones. No reversal pass.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "queue = deque([root]); left_to_right = True",
        "while queue:",
        "    level = deque()",
        "    for _ in range(len(queue)):",
        "        node = queue.popleft()",
        "        if left_to_right: level.append(node.val)",
        "        else: level.appendleft(node.val)",
        "        push node.left, then node.right",
        "    result.append(list(level))",
        "    left_to_right = not left_to_right",
        "return result",
      ],
      code: `from collections import deque
def zigzag_level_order(root):
    result = []
    queue = deque([root] if root else [])
    left_to_right = True
    while queue:
        level = deque()
        for _ in range(len(queue)):
            node = queue.popleft()
            if left_to_right:
                level.append(node.val)
            else:
                level.appendleft(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(list(level))
        left_to_right = not left_to_right
    return result`,
      steps: [
        {
          title: "Queue the root; direction left → right",
          body:
            "Instead of reversing a row afterwards, build each row in the right order from the start. `left_to_right` says which end of the level deque new values go to.\n\nAt level 0 it is `True`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 3 · 9 20 · 15 7",
            },
            {
              kind: "hash",
              label: "queue (front → back)",
              entries: [{ key: "q[0]", value: "3", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left_to_right", value: "True" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 → append right → [3]",
          body:
            "`left_to_right` is true, so the value is appended to the right end of the level deque. Children 9 and 20 are queued.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "compare" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "9", state: "new" },
                { key: "q[1]", value: "20", state: "new" },
              ],
            },
            { kind: "vars", label: "level deque", items: [{ name: "level", value: "[3]" }] },
          ],
        },
        {
          title: "Flip direction → right to left",
          body:
            "Level 0 is finished: `[[3]]`. Then `left_to_right = not True` becomes `False`, so the next row is built from the right end.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            { kind: "matrix", label: "result", rows: [[3]], states: { "0,0": "found" } },
            {
              kind: "vars",
              items: [
                { name: "left_to_right", value: "False", state: "active" },
                { name: "next row", value: "right → left" },
              ],
            },
          ],
        },
        {
          title: "Pop 9 → appendleft → [9]",
          body:
            "`left_to_right` is false, so `level.appendleft(9)` puts 9 at the left end. A deque does that in O(1) - a list would shift everything.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [{ key: "q[0]", value: "20", state: "active" }],
            },
            { kind: "vars", label: "level deque", items: [{ name: "level", value: "[9]" }] },
          ],
        },
        {
          title: "Pop 20 → appendleft → [20, 9]",
          body:
            "Prepending 20 in front of 9 produces `[20, 9]` - the reversed row, with no reverse pass.\n\nChildren 15 and 7 are queued.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "15", state: "new" },
                { key: "q[1]", value: "7", state: "new" },
              ],
            },
            {
              kind: "vars",
              label: "level deque",
              items: [{ name: "level", value: "[20, 9]", state: "found" }],
            },
          ],
        },
        {
          title: "Append [20, 9] → [[3], [20, 9]]",
          body:
            "`list(level)` is appended to the result, then the direction flips back to left to right.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[3], [20, 9]],
              states: { "1,0": "found", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "left_to_right", value: "True" }] },
          ],
        },
        {
          title: "Level 2: append right → [15, 7]",
          body:
            "Direction is left to right again, so 15 then 7 are appended normally. The queue empties.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
            },
            { kind: "hash", label: "queue after", entries: [], emptyHint: "empty" },
            { kind: "vars", label: "level deque", items: [{ name: "level", value: "[15, 7]" }] },
          ],
        },
        {
          title: "Return the zigzag rows",
          body:
            "Each node enters and leaves the queue once, and each value is pushed to a deque once: O(n). No row is ever reversed.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "result", rows: [[3], [20, 9], [15, 7]] },
            {
              kind: "answer",
              label: "return",
              value: "[[3], [20, 9], [15, 7]]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "two-stacks",
      name: "Two stacks",
      tagline: "One stack per level. Push children in the order the next row needs, and the stack does the reversing.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "current, next_level = [root], []",
        "while current:",
        "    vals = []",
        "    while current:",
        "        node = current.pop()",
        "        vals.append(node.val)",
        "        if left_to_right: order = (node.left, node.right)",
        "        else: order = (node.right, node.left)",
        "        for child in order:",
        "            if child: next_level.append(child)",
        "    result.append(vals)",
        "    current, next_level = next_level, []",
        "    left_to_right = not left_to_right",
        "return result",
      ],
      code: `def zigzag_level_order(root):
    if root is None:
        return []
    result = []
    current, next_level = [root], []
    left_to_right = True
    while current:
        vals = []
        while current:
            node = current.pop()
            vals.append(node.val)
            if left_to_right:
                children = (node.left, node.right)
            else:
                children = (node.right, node.left)
            for child in children:
                if child:
                    next_level.append(child)
        result.append(vals)
        current, next_level = next_level, []
        left_to_right = not left_to_right
    return result`,
      steps: [
        {
          title: "Two stacks: current and next",
          body:
            "A stack reverses whatever is pushed into it. Keep one stack per level: pop nodes from `current`, push their children onto `next_level` in the order the next row needs.\n\nStart with `current = [3]` and `left_to_right = True`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 3 · 9 20 · 15 7",
            },
            {
              kind: "stack",
              label: "current",
              items: [{ value: "3", state: "active" }],
              topLabel: "pop",
            },
            { kind: "stack", label: "next_level", items: [], topLabel: "push" },
          ],
        },
        {
          title: "Pop 3 → push 9 then 20",
          body:
            "`left_to_right` is true, so children are pushed left first, then right: `next_level = [9, 20]` with 20 on top.\n\nThat means 20 is popped first on the next round - exactly what right-to-left needs.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "compare" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "stack", label: "current", items: [], topLabel: "pop" },
            {
              kind: "stack",
              label: "next_level",
              items: [{ value: "9" }, { value: "20", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "vals", value: "[3]" }] },
          ],
        },
        {
          title: "Level 0 done → swap stacks",
          body:
            "`result.append([3])`, then `current, next_level = next_level, []`. The direction flips: the next level is read right to left.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "result", rows: [[3]], states: { "0,0": "found" } },
            {
              kind: "stack",
              label: "current",
              items: [{ value: "9" }, { value: "20", state: "active" }],
              topLabel: "pop",
            },
            { kind: "vars", items: [{ name: "left_to_right", value: "False" }] },
          ],
        },
        {
          title: "Pop 20 → push 7 then 15",
          body:
            "Right to left: children are pushed right first, then left. `next_level = [7, 15]` with 15 on top, so 15 pops first next round - left to right again.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            {
              kind: "stack",
              label: "current",
              items: [{ value: "9", state: "active" }],
              topLabel: "pop",
            },
            {
              kind: "stack",
              label: "next_level",
              items: [{ value: "7" }, { value: "15", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "vals", value: "[20]" }] },
          ],
        },
        {
          title: "Pop 9 → level [20, 9]",
          body:
            "9 has no children, so the stacks only shrink. `vals = [20, 9]` - already in zigzag order.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "stack", label: "current", items: [], topLabel: "pop" },
            {
              kind: "stack",
              label: "next_level",
              items: [{ value: "7" }, { value: "15", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "vals", value: "[20, 9]", state: "found" }] },
          ],
        },
        {
          title: "Append and swap → current [7, 15]",
          body:
            "Result is now `[[3], [20, 9]]` and the direction flips back to left to right.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[3], [20, 9]],
              states: { "1,0": "found", "1,1": "found" },
            },
            {
              kind: "stack",
              label: "current",
              items: [{ value: "7" }, { value: "15", state: "active" }],
              topLabel: "pop",
            },
            { kind: "vars", items: [{ name: "left_to_right", value: "True" }] },
          ],
        },
        {
          title: "Pop 15, then 7 → [15, 7]",
          body:
            "Left to right: no children left, so both pops just collect values. The next stack stays empty.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "current", items: [], topLabel: "pop" },
            { kind: "stack", label: "next_level", items: [], topLabel: "push" },
            { kind: "vars", items: [{ name: "vals", value: "[15, 7]" }] },
          ],
        },
        {
          title: "Return the zigzag rows",
          body:
            "Every node is pushed and popped once across the two stacks: O(n) time. The push order - not a reverse - decides each row's direction.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            { kind: "matrix", label: "result", rows: [[3], [20, 9], [15, 7]] },
            {
              kind: "answer",
              label: "return",
              value: "[[3], [20, 9], [15, 7]]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
