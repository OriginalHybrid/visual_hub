import type { Lesson } from "../../lib/types";

export const pathSumII: Lesson = {
  question: 113,
  statement:
    "Given the `root` of a binary tree and an integer `targetSum`, return every root-to-leaf path whose values add up to `targetSum`, as a list of paths (each path is a list of node values). A path must end at a leaf.",
  example: {
    input: "root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22",
    output: "[[5,4,11,2],[5,8,4,5]]",
    explanation: "5 + 4 + 11 + 2 = 22 and 5 + 8 + 4 + 5 = 22.",
  },
  tags: ["Tree", "Depth-First Search", "Backtracking", "Binary Tree"],
  approaches: [
    {
      id: "collect-then-filter",
      name: "Collect all paths, then filter",
      tagline: "Store every root-to-leaf path first, then keep the ones that add up to the target.",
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
        "return [p for p in paths if sum(p) == target]",
      ],
      code: `def path_sum(root, target):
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
    return [p for p in paths if sum(p) == target]`,
      steps: [
        {
          title: "Enter 5: path = [5]",
          body:
            "The most literal solution: a root-to-leaf path is a list of values, so build them all, then keep the ones that sum to 22.\n\n`collect(5, [])` appends the root - the shared `path` becomes `[5]`. Nothing is filtered yet.",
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
                { label: "5", parent: 5, side: "L" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "collect", args: "node=5", state: "active" }],
            },
            { kind: "array", label: "path", values: [5], states: { 0: "active" } },
          ],
        },
        {
          title: "Descend left: append 4",
          body:
            "5 has a left child, so `collect(4, path)` runs and appends 4: path = `[5, 4]`.\n\nFrame 5 stays on the call stack, waiting.",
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
                { label: "5", parent: 5, side: "L" },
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
          body: "4's left child is 11, so the path grows to `[5, 4, 11]`.",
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
                { label: "5", parent: 5, side: "L" },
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
            "7 has no children, so `[5, 4, 11, 7]` is a complete root-to-leaf path. Copy it into `paths` - a copy, because `path` keeps mutating.\n\nThen the call returns and 7 pops back off.",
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
                { label: "5", parent: 5, side: "L" },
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
            "11's right child 2 is also a leaf: append 2, see `[5, 4, 11, 2]`, copy it, pop.\n\nNow 11 pops too - the path shrinks back to `[5, 4]`.",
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
                { label: "5", parent: 5, side: "L" },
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
          title: "Right subtree: three more paths",
          body:
            "The root's right child 8 is collected the same way: 8 → 13, 8 → 4 → 5 and 8 → 4 → 1. The snapshot shows the last leaf, 1.\n\nFive complete paths are stored. Copying each path costs its length, so with height `h` this stage is O(n·h) - the filtering stage is only O(n) on top of that.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Most of this work is wasted",
            text: "Only paths that sum to 22 matter. Backtracking (approach 3) checks the sum while walking and never copies a path that cannot match.",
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
                { label: "5", parent: 5, side: "L", state: "visited" },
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
            {
              kind: "hash",
              label: "paths",
              entries: [
                { key: "#1", value: "[5,4,11,7]" },
                { key: "#2", value: "[5,4,11,2]" },
                { key: "#3", value: "[5,8,13]" },
                { key: "#4", value: "[5,8,4,5]" },
                { key: "#5", value: "[5,8,4,1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Path #1: 5+4+11+7 = 27 → drop",
          body:
            "Now filter: add up each stored path and keep only those equal to 22.\n\n`5 + 4 + 11 + 7 = 27 ≠ 22` - discarded.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "paths",
              entries: [
                { key: "#1", value: "[5,4,11,7]", state: "active" },
                { key: "#2", value: "[5,4,11,2]" },
                { key: "#3", value: "[5,8,13]" },
                { key: "#4", value: "[5,8,4,5]" },
                { key: "#5", value: "[5,8,4,1]" },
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
              verdictText: "27 ≠ 22 → drop",
            },
          ],
        },
        {
          title: "Path #2: 22 → keep it",
          body:
            "`5 + 4 + 11 + 2 = 22` matches, so `[5,4,11,2]` joins the answer.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "matches",
              entries: [{ key: "#2", value: "[5,4,11,2]", state: "found" }],
            },
            {
              kind: "calc",
              label: "sum(path #2)",
              left: "5+4+11",
              op: "+",
              right: "2",
              result: "22",
              verdict: "match",
              verdictText: "22 == 22 → keep",
            },
          ],
        },
        {
          title: "Finish the filter → two paths",
          body:
            "The rest: `5+8+13 = 26` (drop), `5+8+4+5 = 22` (keep), `5+8+4+1 = 18` (drop).\n\nExactly the two expected paths survive.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "matches",
              entries: [
                { key: "#2", value: "[5,4,11,2]" },
                { key: "#4", value: "[5,8,4,5]", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "sum(#3)", value: "26", state: "muted" },
                { name: "sum(#4)", value: "22", state: "found" },
                { name: "sum(#5)", value: "18", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "[[5,4,11,2],[5,8,4,5]]", sub: "both add up to 22" },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack",
      tagline: "Each stack entry carries the node, the sum still needed and a copy of the path.",
      time: "O(n·h)",
      space: "O(h²)",
      pseudocode: [
        "result = []",
        "stack = [(root, target, [])] if root else []",
        "while stack:",
        "    node, remaining, path = stack.pop()",
        "    remaining -= node.val",
        "    path = path + [node.val]",
        "    if node is a leaf:",
        "        if remaining == 0: result.append(path)",
        "        continue",
        "    if node.right: push (right, remaining, path)",
        "    if node.left: push (left, remaining, path)",
        "return result",
      ],
      code: `def path_sum(root, target):
    result = []
    stack = [(root, target, [])] if root else []
    while stack:
        node, remaining, path = stack.pop()
        remaining -= node.val
        path = path + [node.val]
        if node.left is None and node.right is None:
            if remaining == 0:
                result.append(path)
            continue
        if node.right is not None:
            stack.append((node.right, remaining, path))
        if node.left is not None:
            stack.append((node.left, remaining, path))
    return result`,
      steps: [
        {
          title: "Seed the stack with (5, 22, [])",
          body:
            "Explicit DFS, no recursion: every stack entry is `(node, sum still needed, path so far)`. The root starts with the full target and an empty path.",
          pseudoLine: 2,
          codeLine: 3,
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
                { label: "5", parent: 5, side: "L" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "(5, 22, [])", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 5: remaining = 17, path = [5]",
          body:
            "Pop the entry, subtract the node's value (`22 − 5 = 17`) and extend the path: `[] + [5] = [5]`.\n\nExtending with `+` builds a **new** list - the parent's path is untouched.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            { kind: "calc", left: "22", op: "−", right: "5", result: "17" },
            { kind: "array", label: "path", values: [5], states: { 0: "active" } },
          ],
        },
        {
          title: "5 is no leaf → push 8 then 4",
          body:
            "5 has children, so it cannot close a path. Push right child 8 first, left child 4 second - 4 will pop first.\n\nEach pushed entry carries its own copy of the path `[5]` and the remaining sum 17.",
          pseudoLine: 11,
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
                { label: "5", parent: 5, side: "L" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(4, 17, [5])", state: "active" },
                { value: "(8, 17, [5])" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 4: remaining = 13, path = [5,4]",
          body:
            "`17 − 4 = 13` and the path becomes `[5, 4]` - a fresh copy again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(8, 17, [5])" }] },
            { kind: "calc", left: "17", op: "−", right: "4", result: "13" },
            { kind: "array", label: "path", values: [5, 4], states: { 1: "active" } },
          ],
        },
        {
          title: "Push 11 (4 has no right child)",
          body:
            "Only the left child exists, so a single entry `(11, 13, [5,4])` goes on top.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(11, 13, [5,4])", state: "active" },
                { value: "(8, 17, [5])" },
              ],
            },
          ],
        },
        {
          title: "Pop 11: remaining = 2, path = [5,4,11]",
          body: "`13 − 11 = 2`, path `[5, 4, 11]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(8, 17, [5])" }] },
            { kind: "calc", left: "13", op: "−", right: "11", result: "2" },
            { kind: "array", label: "path", values: [5, 4, 11], states: { 2: "active" } },
          ],
        },
        {
          title: "Push 2 then 7",
          body:
            "Both children are pushed with remaining 2 and the path `[5,4,11]`: right 2 first, left 7 second.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(7, 2, [5,4,11])", state: "active" },
                { value: "(2, 2, [5,4,11])" },
                { value: "(8, 17, [5])" },
              ],
            },
          ],
        },
        {
          title: "Pop 7: remaining = 2 − 7 = −5",
          body: "`2 − 7 = −5`, path `[5, 4, 11, 7]`. Compute first, decide next.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(2, 2, [5,4,11])" }, { value: "(8, 17, [5])" }] },
            { kind: "calc", left: "2", op: "−", right: "7", result: "−5" },
            { kind: "array", label: "path", values: [5, 4, 11, 7], states: { 3: "active" } },
          ],
        },
        {
          title: "7 is a leaf but −5 ≠ 0 → continue",
          body:
            "The leaf test is true, but `remaining == 0` is false, so nothing is appended: this path is dropped.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "−5", op: "==", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "leaf", value: "True" }, { name: "action", value: "continue", state: "muted" }] },
          ],
        },
        {
          title: "Pop 2: remaining = 0 → append [5,4,11,2]",
          body:
            "`2 − 2 = 0`, path `[5, 4, 11, 2]`. 2 is a leaf and the remaining sum is exactly 0, so this path is added to `result`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(8, 17, [5])" }] },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdict: "match", verdictText: "remaining == 0" },
            { kind: "hash", label: "result", entries: [{ key: "#1", value: "[5,4,11,2]", state: "found" }] },
          ],
        },
        {
          title: "Right side repeats → second path, then done",
          body:
            "Pop 8: `17 − 8 = 9`, path `[5,8]`. Push 4 then 13: 13 gives `9 − 13 = −4` (dropped). 4 gives `9 − 4 = 5`, path `[5,8,4]`, and pushes 1 then 5: `5 − 5 = 0` at a leaf appends `[5,8,4,5]`, while `5 − 1 = 4` at leaf 1 is dropped.\n\nThe stack empties and both matching paths are returned. Every entry owns a path copy, so memory is O(h²) in the worst case - approach 3 avoids the copies.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "#1", value: "[5,4,11,2]" },
                { key: "#2", value: "[5,8,4,5]", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "8: 17 − 8", value: "9" },
                { name: "13: 9 − 13", value: "−4", state: "muted" },
                { name: "4: 9 − 4", value: "5" },
                { name: "5: 5 − 5", value: "0", state: "found" },
                { name: "1: 5 − 1", value: "4", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "[[5,4,11,2],[5,8,4,5]]" },
          ],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Keep one shared path list, push on the way down, pop on the way up, and snapshot only matching leaves.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "result, path = [], []",
        "def walk(node, remaining):",
        "    if node is None: return",
        "    remaining -= node.val",
        "    path.append(node.val)",
        "    if node is a leaf:",
        "        if remaining == 0: result.append(path[:])",
        "    else:",
        "        walk(node.left, remaining)",
        "        walk(node.right, remaining)",
        "    path.pop()",
        "walk(root, target)",
        "return result",
      ],
      code: `def path_sum(root, target):
    result, path = [], []

    def walk(node, remaining):
        if node is None:
            return
        remaining -= node.val
        path.append(node.val)
        if node.left is None and node.right is None:
            if remaining == 0:
                result.append(path[:])
        else:
            walk(node.left, remaining)
            walk(node.right, remaining)
        path.pop()

    walk(root, target)
    return result`,
      steps: [
        {
          title: "walk(5, 22): remaining 17, path [5]",
          body:
            "Backtracking keeps **one** path list for the whole search. On the way down we append; on the way up we pop - so the list always mirrors the current call stack.\n\n`22 − 5 = 17` is computed first, then 5 is appended: path = `[5]`.",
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
                { label: "5", parent: 5, side: "L" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(5, 22)", state: "active" }],
            },
            { kind: "calc", left: "22", op: "−", right: "5", result: "17" },
            { kind: "array", label: "path (shared)", values: [5], states: { 0: "active" } },
          ],
        },
        {
          title: "5 is not a leaf → walk(4, 17)",
          body:
            "The leaf test fails, so the `else` branch recurses into the left child with the same remaining 17.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(4, 17)", state: "active" },
                { name: "walk(5, 22)", state: "waiting" },
              ],
            },
            { kind: "array", label: "path (shared)", values: [5], states: { 0: "visited" } },
          ],
        },
        {
          title: "walk(4, 17): remaining 13, path [5,4]",
          body: "`17 − 4 = 13`, then 4 joins the shared path.",
          pseudoLine: 4,
          codeLine: 7,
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
                { label: "5", parent: 5, side: "L" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(4, 17)", state: "active" },
                { name: "walk(5, 22)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "17", op: "−", right: "4", result: "13" },
            { kind: "array", label: "path (shared)", values: [5, 4], states: { 1: "active" } },
          ],
        },
        {
          title: "Not a leaf → walk(11, 13)",
          body: "4 has a left child, so recurse with remaining 13.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(11, 13)", state: "active" },
                { name: "walk(4, 17)", state: "waiting" },
                { name: "walk(5, 22)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(11, 13): remaining 2, path [5,4,11]",
          body: "`13 − 11 = 2`, then 11 is appended.",
          pseudoLine: 4,
          codeLine: 7,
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
                { label: "5", parent: 5, side: "L" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(11, 13)", state: "active" },
                { name: "walk(4, 17)", state: "waiting" },
                { name: "walk(5, 22)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "13", op: "−", right: "11", result: "2" },
            { kind: "array", label: "path (shared)", values: [5, 4, 11], states: { 2: "active" } },
          ],
        },
        {
          title: "Not a leaf → walk(7, 2)",
          body: "Recurse left with what is left: 2.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(7, 2)", state: "active" },
                { name: "walk(11, 13)", state: "waiting" },
                { name: "walk(4, 17)", state: "waiting" },
                { name: "walk(5, 22)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(7, 2): remaining −5, path [...,7]",
          body: "`2 − 7 = −5`, then 7 is appended: path = `[5, 4, 11, 7]`.",
          pseudoLine: 4,
          codeLine: 7,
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
                { label: "5", parent: 5, side: "L" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "7", result: "−5" },
            { kind: "array", label: "path (shared)", values: [5, 4, 11, 7], states: { 3: "active" } },
          ],
        },
        {
          title: "7 is a leaf: −5 == 0? No → pop",
          body:
            "The leaf test passes but `remaining == 0` is false, so nothing is appended. Then `path.pop()` removes 7 - the shared list is `[5, 4, 11]` again, matching the frames below.\n\nThis pop is the “backtrack”.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "−5", op: "==", right: "0", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(7, 2)", args: "returns", state: "returning" },
                { name: "walk(11, 13)", state: "waiting" },
                { name: "walk(4, 17)", state: "waiting" },
                { name: "walk(5, 22)", state: "waiting" },
              ],
            },
            { kind: "array", label: "path after pop", values: [5, 4, 11], states: { 2: "active" } },
          ],
        },
        {
          title: "Back at 11 → walk(2, 2)",
          body:
            "Left failed silently, so the right child is walked with the same remaining 2.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2, 2)", state: "active" },
                { name: "walk(11, 13)", state: "waiting" },
                { name: "walk(4, 17)", state: "waiting" },
                { name: "walk(5, 22)", state: "waiting" },
              ],
            },
            { kind: "array", label: "path (shared)", values: [5, 4, 11], states: { 2: "visited" } },
          ],
        },
        {
          title: "walk(2, 2): remaining 0, path [5,4,11,2]",
          body: "`2 − 2 = 0`, then 2 is appended.",
          pseudoLine: 4,
          codeLine: 7,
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
                { label: "5", parent: 5, side: "L" },
                { label: "1", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdict: "match", verdictText: "nothing left to find" },
            { kind: "array", label: "path (shared)", values: [5, 4, 11, 2], states: { 3: "active" } },
          ],
        },
        {
          title: "Leaf and 0 == 0 → snapshot it",
          body:
            "2 is a leaf and the remaining sum is 0, so `path[:]` is copied into `result` - a copy, so later pops cannot erase it.\n\nThen the call pops 2 and returns.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "append a copy" },
            { kind: "hash", label: "result", entries: [{ key: "#1", value: "[5,4,11,2]", state: "found" }] },
            { kind: "array", label: "path after pop", values: [5, 4, 11], states: { 2: "active" } },
          ],
        },
        {
          title: "Right subtree adds the second path",
          body:
            "Backtracking up to 5 pops 11 and 4, then walks the right side: `walk(8, 17)` → 9, `walk(4, 9)` → 5, `walk(5, 5)` → 0 at a leaf, so `[5, 8, 4, 5]` is appended. `walk(1, 5)` → 4 at a leaf is rejected.\n\nEvery node enters and leaves `path` exactly once: O(n) time, O(h) space. This is the expected interview solution.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "#1", value: "[5,4,11,2]" },
                { key: "#2", value: "[5,8,4,5]", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack (end)",
              frames: [{ name: "walk(5, 22)", args: "returns", state: "done" }],
            },
            { kind: "answer", label: "return", value: "[[5,4,11,2],[5,8,4,5]]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
