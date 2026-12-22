import type { Lesson } from "../../lib/types";

export const pathSum: Lesson = {
  question: 112,
  statement:
    "Given the `root` of a binary tree and an integer `targetSum`, return `true` if the tree has a root-to-leaf path whose values add up to `targetSum`, and `false` otherwise. A leaf is a node with no children - a path must end there.",
  example: {
    input: "root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22",
    output: "true",
    explanation: "The path 5 → 4 → 11 → 2 adds up to 22.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-paths",
      name: "Collect every path",
      tagline: "Write down all root-to-leaf paths first, then add up each one and compare with the target.",
      time: "O(n·h)",
      space: "O(n·h)",
      pseudocode: [
        "paths = []",
        "def collect(node, path):",
        "    if node is None: return",
        "    path.append(node.val)",
        "    if node is a leaf: paths.append(copy of path)",
        "    collect(node.left, path)",
        "    collect(node.right, path)",
        "    path.pop()",
        "collect(root, [])",
        "for p in paths:",
        "    if sum(p) == target: return True",
        "return False",
      ],
      code: `def has_path_sum(root, target):
    paths = []

    def collect(node, path):
        if node is None:
            return
        path.append(node.val)
        if node.left is None and node.right is None:
            paths.append(path[:])
        collect(node.left, path)
        collect(node.right, path)
        path.pop()

    collect(root, [])
    for p in paths:
        if sum(p) == target:
            return True
    return False`,
      steps: [
        {
          title: "Enter 5: path = [5]",
          body:
            "A path is just a list of values, so the most literal solution is to build **every** root-to-leaf path first and check them afterwards.\n\n`collect(5, [])` appends the root: the shared `path` list becomes `[5]`. Nothing is decided yet - we only descend and record.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "4", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "11", parent: 1, side: "L" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "collect", args: "node=5", state: "active" }],
            },
            { kind: "array", label: "path", values: [5], states: { 0: "active" }, caption: "shared while descending" },
          ],
        },
        {
          title: "Descend left: append 4",
          body:
            "5 has a left child, so `collect(4, path)` runs and appends 4: the path is now `[5, 4]`.\n\nThe frame for 5 stays on the call stack, waiting for its child to finish.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "visited" },
                { label: "4", parent: 0, side: "L", state: "active" },
                { label: "8", parent: 0, side: "R" },
                { label: "11", parent: 1, side: "L" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=4", state: "active" },
                { name: "collect", args: "node=5", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: [5, 4], states: { 1: "active" } },
          ],
        },
        {
          title: "Descend again: append 11",
          body:
            "4's left child is 11, so the path grows to `[5, 4, 11]`.\n\nThe call stack now has three frames: one active, two waiting.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "visited" },
                { label: "4", parent: 0, side: "L", state: "visited" },
                { label: "8", parent: 0, side: "R" },
                { label: "11", parent: 1, side: "L", state: "active" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=11", state: "active" },
                { name: "collect", args: "node=4", state: "waiting" },
                { name: "collect", args: "node=5", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: [5, 4, 11], states: { 2: "active" } },
          ],
        },
        {
          title: "Leaf 7 → snapshot the path",
          body:
            "11's left child 7 has no children - it is a leaf, so `[5, 4, 11, 7]` is a complete root-to-leaf path. Copy it into `paths` (a copy, because `path` keeps changing).\n\nAfter the copy the call returns and 7 is popped back off.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "11", parent: 1, side: "L", state: "visited" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L", state: "active" },
                { label: "2", parent: 3, side: "R" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=7", state: "active" },
                { name: "collect", args: "node=11", state: "waiting" },
                { name: "collect", args: "node=4", state: "waiting" },
                { name: "collect", args: "node=5", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: [5, 4, 11, 7], states: { 3: "active" } },
            { kind: "hash", label: "paths", entries: [{ key: "#1", value: "[5,4,11,7]", state: "new" }] },
          ],
        },
        {
          title: "Leaf 2 → second snapshot",
          body:
            "Back at 11, the right child 2 is also a leaf: append 2, see the path `[5, 4, 11, 2]`, copy it, then pop.\n\nBoth children of 11 are done, so 11 pops too - the path shrinks back to `[5, 4]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "11", parent: 1, side: "L", state: "visited" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R", state: "active" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=2", state: "active" },
                { name: "collect", args: "node=11", state: "waiting" },
                { name: "collect", args: "node=4", state: "waiting" },
                { name: "collect", args: "node=5", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: [5, 4, 11, 2], states: { 3: "active" } },
            {
              kind: "hash",
              label: "paths",
              entries: [
                { key: "#1", value: "[5,4,11,7]" },
                { key: "#2", value: "[5,4,11,2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Right subtree: two more paths",
          body:
            "The root's right child 8 is collected the same way: 8 → 13 is a leaf, and 8 → 4 → 1 is a leaf. The snapshot shows the last one, `[5, 8, 4, 1]`.\n\nFour complete paths are stored now. Copying a path costs its length, so with tree height `h` this whole approach is O(n·h) - not the O(n) we could get.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Storing paths is wasteful",
            text: "The paths are only ever added up once. Carrying the running sum while descending (approach 3) skips the copies entirely.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R", state: "visited" },
                { label: "11", parent: 1, side: "L" },
                { label: "13", parent: 2, side: "L", state: "visited" },
                { label: "4", parent: 2, side: "R", state: "visited" },
                { label: "7", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
                { label: "1", parent: 5, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=1", state: "active" },
                { name: "collect", args: "node=4", state: "waiting" },
                { name: "collect", args: "node=8", state: "waiting" },
                { name: "collect", args: "node=5", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: [5, 8, 4, 1], states: { 3: "active" } },
            {
              kind: "hash",
              label: "paths",
              entries: [
                { key: "#1", value: "[5,4,11,7]" },
                { key: "#2", value: "[5,4,11,2]" },
                { key: "#3", value: "[5,8,13]" },
                { key: "#4", value: "[5,8,4,1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add path #1: 5+4+11+7 = 27",
          body:
            "Now the second half of the plan: add up each stored path and compare with `target = 22`.\n\n`5 + 4 + 11 + 7 = 27`, and `27 ≠ 22`, so this path is not an answer - move on.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "paths",
              entries: [
                { key: "#1", value: "[5,4,11,7]", state: "active" },
                { key: "#2", value: "[5,4,11,2]" },
                { key: "#3", value: "[5,8,13]" },
                { key: "#4", value: "[5,8,4,1]" },
              ],
            },
            {
              kind: "calc",
              label: "sum(path #1)",
              left: "5+4+11",
              op: "+",
              right: "7",
              result: "27",
              verdict: "too-big",
              verdictText: "27 ≠ target 22",
            },
          ],
        },
        {
          title: "Path #2 sums to 22 → return True",
          body:
            "`5 + 4 + 11 + 2 = 22` equals the target, so return True immediately - the remaining paths never need to be checked.\n\nCorrect, but it stored four paths just to add them up once each.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "paths",
              entries: [
                { key: "#1", value: "[5,4,11,7]" },
                { key: "#2", value: "[5,4,11,2]", state: "found" },
                { key: "#3", value: "[5,8,13]", state: "muted" },
                { key: "#4", value: "[5,8,4,1]", state: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "sum(path #2)",
              left: "5+4+11",
              op: "+",
              right: "2",
              result: "22",
              verdict: "match",
              verdictText: "22 == target 22",
            },
            { kind: "answer", label: "return", value: "true", sub: "some root-to-leaf path sums to 22" },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack",
      tagline: "Pair every node with the sum still needed and drive the DFS with an explicit stack.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None: return False",
        "stack = [(root, target)]",
        "while stack:",
        "    node, remaining = stack.pop()",
        "    remaining -= node.val",
        "    if node is a leaf:",
        "        if remaining == 0: return True",
        "        continue",
        "    if node.right: push (right, remaining)",
        "    if node.left: push (left, remaining)",
        "return False",
      ],
      code: `def has_path_sum(root, target):
    if root is None:
        return False
    stack = [(root, target)]
    while stack:
        node, remaining = stack.pop()
        remaining -= node.val
        if node.left is None and node.right is None:
            if remaining == 0:
                return True
            continue
        if node.right is not None:
            stack.append((node.right, remaining))
        if node.left is not None:
            stack.append((node.left, remaining))
    return False`,
      steps: [
        {
          title: "Seed the stack with (5, 22)",
          body:
            "Instead of recursion, keep an explicit stack of `(node, sum still needed)` pairs. The root starts with the full target.\n\nEach pop spends one node's value, then decides whether the rest can still reach exactly 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "4", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "11", parent: 1, side: "L" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "(5, 22)", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "target", value: "22" }] },
          ],
        },
        {
          title: "Pop 5: remaining = 22 − 5",
          body:
            "Take the top pair off the stack and subtract the node's value: `22 − 5 = 17`.\n\n17 is what the rest of a path through 5 must still add up to.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "5" },
                { name: "remaining", value: "17", state: "active" },
              ],
            },
            { kind: "calc", left: "22", op: "−", right: "5", result: "17" },
          ],
        },
        {
          title: "5 is no leaf → push 8 and 4",
          body:
            "5 has two children, so it cannot end a path. Push the right child first, then the left child - a stack pops the last pushed first, so the left subtree is explored first.\n\nBoth entries carry the same remaining sum 17.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "visited" },
                { label: "4", parent: 0, side: "L", state: "active" },
                { label: "8", parent: 0, side: "R", state: "active" },
                { label: "11", parent: 1, side: "L" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(4, 17)", state: "active" },
                { value: "(8, 17)" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 4: remaining = 17 − 4 = 13",
          body: "13 is what remains after 5 and 4.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(8, 17)" }] },
            { kind: "calc", left: "17", op: "−", right: "4", result: "13" },
          ],
        },
        {
          title: "4 has only a left child → push 11",
          body:
            "4's right child is None, so only the left push happens: `(11, 13)` goes on top.\n\nThe `(8, 17)` entry waits below - it is explored after the whole left subtree.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L", state: "visited" },
                { label: "8", parent: 0, side: "R" },
                { label: "11", parent: 1, side: "L", state: "active" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(11, 13)", state: "active" },
                { value: "(8, 17)" },
              ],
            },
          ],
        },
        {
          title: "Pop 11: remaining = 13 − 11 = 2",
          body:
            "After 5, 4 and 11 the remaining need is 2 - exactly what the prefix `5 + 4 + 11` leaves.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(8, 17)" }] },
            { kind: "calc", left: "13", op: "−", right: "11", result: "2" },
          ],
        },
        {
          title: "Push 2 then 7",
          body:
            "11 has both children, so both go on the stack with remaining 2: right child 2 first, left child 7 second.\n\n7 is on top and will be popped next.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(7, 2)", state: "active" },
                { value: "(2, 2)" },
                { value: "(8, 17)" },
              ],
            },
          ],
        },
        {
          title: "Pop 7: remaining = 2 − 7 = −5",
          body: "`2 − 7 = −5`. Compute first - the decision comes next.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(2, 2)" }, { value: "(8, 17)" }] },
            { kind: "calc", left: "2", op: "−", right: "7", result: "−5" },
          ],
        },
        {
          title: "7 is a leaf, but −5 ≠ 0 → continue",
          body:
            "7 has no children, so this path ends here. The test is `remaining == 0`: `−5 == 0` is False.\n\nSo drop this entry and pop the next one - no path through 7 works.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "−5", op: "==", right: "0", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "leaf", value: "True" },
                { name: "remaining", value: "−5" },
                { name: "action", value: "continue", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop 2: remaining = 2 − 2 = 0",
          body: "The next entry is 2's sibling: `(2, 2)`. Spend its value: `2 − 2 = 0`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(8, 17)" }] },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
          ],
        },
        {
          title: "2 is a leaf and 0 == 0 → return True",
          body:
            "2 has no children and the remaining sum is exactly 0, so `5 → 4 → 11 → 2` adds up to 22. Return True - the `(8, 17)` entry is never even popped.\n\nEvery node is pushed and popped at most once: O(n) time, O(h) stack.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "path found" },
            { kind: "answer", label: "return", value: "true", sub: "5 + 4 + 11 + 2 = 22" },
          ],
        },
      ],
    },
    {
      id: "recursive-remaining",
      name: "Recursive remaining sum",
      tagline: "Subtract the node first, then ask each child to finish the job with what is left.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def has_path_sum(root, target):",
        "    if root is None: return False",
        "    remaining = target - root.val",
        "    if root is a leaf:",
        "        return remaining == 0",
        "    return has_path_sum(root.left, remaining) or has_path_sum(root.right, remaining)",
      ],
      code: `def has_path_sum(root, target):
    if root is None:
        return False
    remaining = target - root.val
    if root.left is None and root.right is None:
        return remaining == 0
    return (has_path_sum(root.left, remaining) or
            has_path_sum(root.right, remaining))`,
      steps: [
        {
          title: "Call (5, 22): remaining = 17",
          body:
            "The recursive version asks one smaller question per node: can this subtree spend `remaining`? Subtract the node's value first, then decide.\n\n`22 − 5 = 17` - the children must now find a path summing to 17.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "4", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "11", parent: 1, side: "L" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "has_path_sum(5, 22)", state: "active" }],
            },
            { kind: "calc", left: "22", op: "−", right: "5", result: "17" },
          ],
        },
        {
          title: "5 is not a leaf → recurse left",
          body:
            "5 has children, so it cannot be the end of the path. Evaluate the left call first: `has_path_sum(4, 17)`.\n\nThe root frame waits - Python's `or` needs the left result before it can try the right one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "has_path_sum(4, 17)", state: "active" },
                { name: "has_path_sum(5, 22)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "remaining passed down", value: "17" }] },
          ],
        },
        {
          title: "(4, 17): remaining = 13",
          body: "`17 − 4 = 13` - the subtree under 4 must now find a path summing to 13.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "visited" },
                { label: "4", parent: 0, side: "L", state: "active" },
                { label: "8", parent: 0, side: "R" },
                { label: "11", parent: 1, side: "L" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", left: "17", op: "−", right: "4", result: "13" },
          ],
        },
        {
          title: "Recurse left: (11, 13)",
          body: "4 also has a child, so go deeper on the left with 13.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "has_path_sum(11, 13)", state: "active" },
                { name: "has_path_sum(4, 17)", state: "waiting" },
                { name: "has_path_sum(5, 22)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(11, 13): remaining = 2",
          body: "`13 − 11 = 2` - only 2 more is needed below 11.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L", state: "visited" },
                { label: "8", parent: 0, side: "R" },
                { label: "11", parent: 1, side: "L", state: "active" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", left: "13", op: "−", right: "11", result: "2" },
          ],
        },
        {
          title: "Recurse left: (7, 2)",
          body: "11 is not a leaf either - its left child 7 is tried with the remaining 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "has_path_sum(7, 2)", state: "active" },
                { name: "has_path_sum(11, 13)", state: "waiting" },
                { name: "has_path_sum(4, 17)", state: "waiting" },
                { name: "has_path_sum(5, 22)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(7, 2): remaining = −5",
          body: "`2 − 7 = −5`. The leaf decision comes next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "11", parent: 1, side: "L", state: "visited" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L", state: "active" },
                { label: "2", parent: 3, side: "R" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "7", result: "−5" },
          ],
        },
        {
          title: "7 is a leaf: −5 == 0? No → False",
          body:
            "7 has no children, so the leaf test fires and returns `remaining == 0`: `−5 == 0` is False.\n\nThat False travels back to 11's frame, whose `or` now tries the right child with the same remaining 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "−5", op: "==", right: "0", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "has_path_sum(7, 2)", args: "returns False", state: "returning" },
                { name: "has_path_sum(11, 13)", state: "waiting" },
                { name: "has_path_sum(4, 17)", state: "waiting" },
                { name: "has_path_sum(5, 22)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at 11 → try right: (2, 2)",
          body:
            "The left call failed, so `or` evaluates the right call: `has_path_sum(2, 2)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "has_path_sum(2, 2)", state: "active" },
                { name: "has_path_sum(11, 13)", state: "waiting" },
                { name: "has_path_sum(4, 17)", state: "waiting" },
                { name: "has_path_sum(5, 22)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(2, 2): remaining = 0",
          body: "`2 − 2 = 0` - the path has been spent exactly.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "11", parent: 1, side: "L", state: "visited" },
                { label: "13", parent: 2, side: "L" },
                { label: "4", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R", state: "active" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0" },
          ],
        },
        {
          title: "Leaf and 0 == 0 → True bubbles up",
          body:
            "2 is a leaf and the remaining sum is 0, so this call returns True. `or` short-circuits: 11 returns True, 4 returns True, 5 returns True.\n\nEach node is visited once: O(n) time, O(h) stack - the expected interview answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "22 − (5+4+11+2) = 0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "has_path_sum(2, 2)", args: "returns True", state: "returning" },
                { name: "has_path_sum(11, 13)", args: "returns True", state: "returning" },
                { name: "has_path_sum(4, 17)", args: "returns True", state: "returning" },
                { name: "has_path_sum(5, 22)", args: "returns True", state: "returning" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
