import type { Lesson } from "../../lib/types";

export const sumRootToLeafNumbers: Lesson = {
  question: 129,
  statement:
    "You are given the `root` of a binary tree whose nodes hold digits from 0 to 9. Every root-to-leaf path spells a number - the path 1 → 2 → 3 is the number 123. Return the total sum of all root-to-leaf numbers. A leaf is a node with no children.",
  example: {
    input: "root = [1, 2, 3]",
    output: "25",
    explanation: "The root-to-leaf paths are 1 → 2 (the number 12) and 1 → 3 (13): 12 + 13 = 25.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-paths",
      name: "Collect every path",
      tagline: "Write down each root-to-leaf path as a string of digits, then convert and add them.",
      time: "O(n·h)",
      space: "O(n·h)",
      pseudocode: [
        "paths = []",
        "def collect(node, path):",
        "    if node is None: return",
        "    path.append(str(node.val))",
        "    if node is a leaf:",
        "        paths.append(\"\".join(path))",
        "    collect(node.left, path)",
        "    collect(node.right, path)",
        "    path.pop()",
        "collect(root, [])",
        "return sum(int(p) for p in paths)",
      ],
      code: `def sum_numbers(root):
    paths = []

    def collect(node, path):
        if node is None:
            return
        path.append(str(node.val))
        if node.left is None and node.right is None:
            paths.append("".join(path))
        collect(node.left, path)
        collect(node.right, path)
        path.pop()

    collect(root, [])
    return sum(int(p) for p in paths)`,
      steps: [
        {
          title: "Enter 1: path = ['1']",
          body:
            "The literal plan: build every root-to-leaf path as a string of digits, then convert and add. `collect` appends the current digit to a shared list.\n\nAt the root the path becomes `['1']`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "collect", args: "node=1", state: "active" }] },
            { kind: "array", label: "path", values: ["1"], states: { 0: "active" }, caption: "shared while descending" },
          ],
        },
        {
          title: "Left child: path = ['1', '2']",
          body:
            "1 has a left child, so recurse into 2. The frame for 1 waits while the child runs.\n\n`path` is shared and grows to `['1', '2']`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=2", state: "active" },
                { name: "collect", args: "node=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: ["1", "2"], states: { 1: "active" } },
          ],
        },
        {
          title: "2 is a leaf → record '12'",
          body:
            "2 has no children - it is a leaf, so the current path is complete. Join the digits: `'1' + '2' = '12'` and store it.\n\nThen the call returns and 2 is popped, leaving `['1']` again.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=2", state: "active" },
                { name: "collect", args: "node=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: ["1", "2"], states: { 1: "active" } },
            { kind: "hash", label: "paths", entries: [{ key: "#1", value: "12", state: "new" }] },
          ],
        },
        {
          title: "Back up, go right: path = ['1', '3']",
          body:
            "After the left subtree finishes, the parent's second call runs - with the same prefix `['1']` plus the new digit 3.\n\nNote the right call receives the original prefix: 12 never leaks into the right branch.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=3", state: "active" },
                { name: "collect", args: "node=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: ["1", "3"], states: { 1: "active" } },
          ],
        },
        {
          title: "3 is a leaf → record '13'",
          body: "Same as before: `['1', '3']` joins to `'13'` and is stored as the second path.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=3", state: "active" },
                { name: "collect", args: "node=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: ["1", "3"], states: { 1: "active" } },
            {
              kind: "hash",
              label: "paths",
              entries: [
                { key: "#1", value: "12" },
                { key: "#2", value: "13", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Convert and add: 12 + 13",
          body: "Finally turn the stored strings into integers and sum them: `12 + 13 = 25`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "paths",
              entries: [
                { key: "#1", value: "12", state: "found" },
                { key: "#2", value: "13", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "12",
              op: "+",
              right: "13",
              result: "25",
              verdict: "match",
              verdictText: "two leaves, two numbers",
            },
          ],
        },
        {
          title: "Return 25",
          body:
            "This works, but it stores a full copy of every path - O(n·h) in the worst case, just to add up digits that could be accumulated on the way down.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "25", sub: "12 + 13" }],
        },
      ],
    },
    {
      id: "bfs-queue",
      name: "BFS with running numbers",
      tagline: "Carry the number built so far in the queue, extending it by one digit per node.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if root is None: return 0",
        "queue = deque([(root, 0)])",
        "total = 0",
        "while queue:",
        "    node, num = queue.popleft()",
        "    num = num * 10 + node.val",
        "    if node is a leaf:",
        "        total += num",
        "    else:",
        "        push children with num",
        "return total",
      ],
      code: `from collections import deque

def sum_numbers(root):
    if root is None:
        return 0
    queue = deque([(root, 0)])
    total = 0
    while queue:
        node, num = queue.popleft()
        num = num * 10 + node.val
        if node.left is None and node.right is None:
            total += num
        else:
            if node.left is not None:
                queue.append((node.left, num))
            if node.right is not None:
                queue.append((node.right, num))
    return total`,
      steps: [
        {
          title: "Queue starts with (1, 0)",
          body:
            "BFS walks the tree level by level with a queue. Each entry carries a node and the number built on the path that reached it - the root starts with prefix 0.\n\n`total = 0`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "queue",
              items: [{ value: "(1, 0)", state: "active" }],
              topLabel: "front",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pop (1, 0): num = 0 × 10 + 1",
          body:
            "Take the front entry and extend the number with the node's digit: `0 × 10 + 1 = 1`.\n\nThis one arithmetic line replaces the whole path list: appending a digit is multiply-by-ten-plus-digit.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "queue", items: [], topLabel: "front" },
            { kind: "calc", left: "0 × 10", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "num", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "1 has children → push (2, 1), (3, 1)",
          body:
            "1 is not a leaf, so both children enter the queue carrying the prefix 1.\n\nLeft is pushed before right, so `(2, 1)` sits at the front.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
            },
            {
              kind: "stack",
              label: "queue",
              items: [
                { value: "(2, 1)", state: "active" },
                { value: "(3, 1)" },
              ],
              topLabel: "front",
            },
          ],
        },
        {
          title: "Pop (2, 1): num = 1 × 10 + 2",
          body: "`1 × 10 + 2 = 12` - the digits 1 then 2 read as twelve.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "queue", items: [{ value: "(3, 1)" }], topLabel: "front" },
            { kind: "calc", left: "1 × 10", op: "+", right: "2", result: "12" },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
          ],
        },
        {
          title: "2 is a leaf → total += 12",
          body: "No children, so this number is final: `total = 0 + 12 = 12`.\n\nNothing is pushed for a leaf.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            { kind: "stack", label: "queue", items: [{ value: "(3, 1)" }], topLabel: "front" },
            { kind: "vars", items: [{ name: "total", value: "12", state: "active" }] },
          ],
        },
        {
          title: "Pop (3, 1): num = 1 × 10 + 3",
          body: "The other child of the root was waiting with the same prefix: `1 × 10 + 3 = 13`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "queue", items: [], topLabel: "front" },
            { kind: "calc", left: "1 × 10", op: "+", right: "3", result: "13" },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
            },
          ],
        },
        {
          title: "3 is a leaf → total = 12 + 13 = 25",
          body: "`total` becomes `12 + 13 = 25`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "12", op: "+", right: "13", result: "25", verdict: "match" },
            { kind: "vars", items: [{ name: "total", value: "25", state: "found" }] },
          ],
        },
        {
          title: "Return 25",
          body:
            "The queue empties and the loop ends. Every node is enqueued once: O(n) time, O(width) space - up to O(n) on a wide tree.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "25", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "dfs-accumulate",
      name: "DFS accumulating a number",
      tagline: "One integer per call: extend it on the way down, add it at the leaves.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node, num):",
        "    if node is None: return 0",
        "    num = num * 10 + node.val",
        "    if node is a leaf:",
        "        return num",
        "    return dfs(node.left, num) + dfs(node.right, num)",
        "",
        "return dfs(root, 0)",
      ],
      code: `def sum_numbers(root):
    return dfs(root, 0)

def dfs(node, num):
    if node is None:
        return 0
    num = num * 10 + node.val
    if node.left is None and node.right is None:
        return num
    return dfs(node.left, num) + dfs(node.right, num)`,
      steps: [
        {
          title: "dfs(1, 0): num = 0 × 10 + 1",
          body:
            "The recursive version carries one integer down instead of a path list. Extending the number with a digit is `num * 10 + digit`.\n\nAt the root: `0 × 10 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "node=1 · num=0", state: "active" }] },
            { kind: "calc", left: "0 × 10", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "1 has children → call dfs(2, 1)",
          body:
            "Not a leaf, so the prefix 1 is passed to the left child. The parent frame waits for both children.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=2 · num=1", state: "active" },
                { name: "dfs", args: "node=1 · num=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(2, 1): num = 1 × 10 + 2 = 12",
          body: "The child extends the prefix with its own digit: `1 × 10 + 2 = 12`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=2 · num=1", state: "active" },
                { name: "dfs", args: "node=1 · num=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 × 10", op: "+", right: "2", result: "12" },
          ],
        },
        {
          title: "2 is a leaf → return 12",
          body: "No children, so this call returns the finished number 12 to its parent.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=2 · returns 12", state: "returning" },
                { name: "dfs", args: "node=1 · num=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "12", state: "active" }] },
          ],
        },
        {
          title: "Back at 1 → call dfs(3, 1)",
          body:
            "The left call is done, so the parent evaluates the right one - with the same prefix 1, not with 12. Each branch builds its own number.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=3 · num=1", state: "active" },
                { name: "dfs", args: "node=1 · num=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(3, 1): num = 1 × 10 + 3 = 13",
          body: "`1 × 10 + 3 = 13`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=3 · num=1", state: "active" },
                { name: "dfs", args: "node=1 · num=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 × 10", op: "+", right: "3", result: "13" },
          ],
        },
        {
          title: "3 is a leaf → return 13",
          body: "13 goes back to the root frame, which now holds both results.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=3 · returns 13", state: "returning" },
                { name: "dfs", args: "node=1 · returns 12 + 13", state: "returning" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "13", state: "active" }] },
          ],
        },
        {
          title: "Add the returns: 12 + 13 = 25",
          body:
            "The root returns `12 + 13 = 25`.\n\nOne integer per call frame, O(h) space, every node visited once - the cleanest O(n) solution.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "12", op: "+", right: "13", result: "25", verdict: "match", verdictText: "two leaf numbers" },
            { kind: "answer", label: "return", value: "25", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
