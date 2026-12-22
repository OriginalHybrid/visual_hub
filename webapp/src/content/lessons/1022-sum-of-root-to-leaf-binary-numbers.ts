import type { Lesson } from "../../lib/types";

export const sumOfRootToLeafBinaryNumbers: Lesson = {
  question: 1022,
  statement:
    "Given the `root` of a binary tree where every node holds a bit (0 or 1), each root-to-leaf path spells a binary number with the most significant bit at the root. Return the sum of all those numbers.",
  example: {
    input: "root = [1,0,1,0,1,0,1]",
    output: "22",
    explanation: "The four root-to-leaf paths are 100 = 4, 101 = 5, 110 = 6 and 111 = 7, and 4 + 5 + 6 + 7 = 22.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-all-paths",
      name: "Collect every path",
      tagline: "Walk the tree, store each root-to-leaf string, convert them all at the end.",
      time: "O(n·h)",
      space: "O(n·h)",
      pseudocode: [
        "paths = []",
        "def collect(node, path):",
        "    if node is None: return",
        "    path = path + str(node.val)",
        "    if node is a leaf: paths.append(path)",
        "    collect(node.left, path)",
        "    collect(node.right, path)",
        'collect(root, "")',
        "return sum(int(p, 2) for p in paths)",
      ],
      code: `def sum_root_to_leaf(root):
    paths = []

    def collect(node, path):
        if node is None:
            return
        path = path + str(node.val)
        if not node.left and not node.right:
            paths.append(path)
        collect(node.left, path)
        collect(node.right, path)

    collect(root, "")
    return sum(int(p, 2) for p in paths)`,
      steps: [
        {
          title: "Start with an empty list",
          body:
            "The most literal plan: gather **every** root-to-leaf path as a string first, and convert the strings only at the end. `collect` carries the path built so far and appends a copy whenever it reaches a leaf.\n\nWe enter with `path = \"\"` at the root, index 0 in level order.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "collect", args: "index 0, path=''", state: "active" }],
            },
            { kind: "vars", items: [{ name: "paths", value: "[]" }] },
          ],
        },
        {
          title: "Root: path = '' + '1'",
          body:
            "Concatenate the node's bit onto the path: `\"\" + \"1\" = \"1\"`. Only then test what kind of node this is.\n\nIndex 0 has children (indexes 1 and 2), so it is not a leaf - the recursion must continue.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            { kind: "calc", label: "extend the path", left: '""', op: "+", right: '"1"', result: '"1"' },
            { kind: "vars", items: [{ name: "is leaf?", value: "no - has children" }] },
          ],
        },
        {
          title: "Recurse left: collect(0, '1')",
          body:
            "`collect(node.left, path)` hands the child the path built so far - the child extends it instead of recomputing from the root.\n\nA new frame is pushed on top while the parent waits.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited", tag: "i=0" },
                { label: "0", parent: 0, side: "L", state: "active", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "index 1, path='1'", state: "active" },
                { name: "collect", args: "index 0, path=''", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Path = '1' + '0' = '10'",
          body:
            "Extend the path with the next bit. Index 1 still has children (3 and 4), so again it is not a leaf.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited", tag: "i=0" },
                { label: "0", parent: 0, side: "L", state: "active", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            { kind: "calc", label: "extend the path", left: '"1"', op: "+", right: '"0"', result: '"10"' },
            { kind: "vars", items: [{ name: "is leaf?", value: "no - has children" }] },
          ],
        },
        {
          title: "Recurse left again: collect(0, '10')",
          body:
            "One more level down, still on the left side. The path so far is `\"10\"` and the stack now holds three frames - each with its own copy of the path.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited", tag: "i=0" },
                { label: "0", parent: 0, side: "L", state: "visited", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "active", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "index 3, path='10'", state: "active" },
                { name: "collect", args: "index 1, path='1'", state: "waiting" },
                { name: "collect", args: "index 0, path=''", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Path = '10' + '0' = '100'",
          body:
            "Index 3 has no children at all - this is the first leaf. Its complete path is `\"100\"`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "active", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            { kind: "calc", label: "extend the path", left: '"10"', op: "+", right: '"0"', result: '"100"' },
            { kind: "vars", items: [{ name: "is leaf?", value: "yes - no children", state: "found" }] },
          ],
        },
        {
          title: "Leaf → append '100'",
          body:
            "The `if` sees no left and no right child, so the path string is stored: `paths = [\"100\"]`.\n\nNothing is converted yet - that is deferred to the end, which is exactly why this approach keeps every path in memory.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "found", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "index 3, path='100'", state: "returning" },
                { name: "collect", args: "index 1, path='1'", state: "waiting" },
                { name: "collect", args: "index 0, path=''", state: "waiting" },
              ],
            },
            { kind: "array", label: "paths", values: ["100"], states: { 0: "found" } },
          ],
        },
        {
          title: "Back up, recurse right: collect(1, '10')",
          body:
            "Frame 3 returns, so its parent (index 1) resumes and calls `collect(node.right, path)` - the right child is index 4 and the path argument is still `\"10\"`.\n\nEach call owns its own copy of the path; the finished `\"100\"` is not reused.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "visited", tag: "i=3" },
                { label: "1", parent: 1, side: "R", state: "active", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "index 4, path='10'", state: "active" },
                { name: "collect", args: "index 1, path='1'", state: "waiting" },
                { name: "collect", args: "index 0, path=''", state: "waiting" },
              ],
            },
            { kind: "array", label: "paths", values: ["100"] },
          ],
        },
        {
          title: "Sibling leaf: '10' + '1' = '101'",
          body:
            "Index 4 is a leaf too, so its extended path is appended immediately: `paths = [\"100\", \"101\"]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", state: "found", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            { kind: "calc", label: "path of the new leaf", left: '"10"', op: "+", right: '"1"', result: '"101"' },
            { kind: "array", label: "paths", values: ["100", "101"], states: { 1: "found" } },
          ],
        },
        {
          title: "The right subtree mirrors it: '11' → '110', '111'",
          body:
            "Back at the root, index 2 gets the path `\"1\" + \"1\" = \"11\"`. Both of its children are leaves, so `\"110\"` and `\"111\"` join the list.\n\nAll four leaves are stored - the walk is complete.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited", tag: "i=0" },
                { label: "0", parent: 0, side: "L", state: "visited", tag: "i=1" },
                { label: "1", parent: 0, side: "R", state: "active", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "visited", tag: "i=3" },
                { label: "1", parent: 1, side: "R", state: "visited", tag: "i=4" },
                { label: "0", parent: 2, side: "L", state: "found", tag: "i=5" },
                { label: "1", parent: 2, side: "R", state: "found", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            { kind: "array", label: "paths", values: ["100", "101", "110", "111"], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "Convert and add: 4 + 5 + 6 + 7 = 22",
          body:
            "Only now are the strings interpreted as binary numbers: `int(\"100\", 2) = 4`, `int(\"101\", 2) = 5`, `int(\"110\", 2) = 6`, `int(\"111\", 2) = 7`.\n\nTheir sum is 22. The cost: every path was stored even though each one is used exactly once.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "path → value",
              entries: [
                { key: '"100"', value: "4", state: "found" },
                { key: '"101"', value: "5", state: "found" },
                { key: '"110"', value: "6", state: "found" },
                { key: '"111"', value: "7", state: "found" },
              ],
            },
            { kind: "calc", left: "4 + 5 + 6", op: "+", right: "7", result: "22", verdict: "match" },
            { kind: "answer", label: "return", value: "22", sub: "4 + 5 + 6 + 7" },
          ],
        },
      ],
    },
    {
      id: "carry-the-string",
      name: "Carry the binary string",
      tagline: "Pass the path down and convert at each leaf - no list of all paths.",
      time: "O(n·h)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node, path):",
        "    if node is None: return 0",
        "    path = path + str(node.val)",
        "    if node is a leaf: return int(path, 2)",
        "    return dfs(node.left, path) + dfs(node.right, path)",
        'return dfs(root, "")',
      ],
      code: `def sum_root_to_leaf(root):
    def dfs(node, path):
        if node is None:
            return 0
        path = path + str(node.val)
        if node.left is None and node.right is None:
            return int(path, 2)
        return dfs(node.left, path) + dfs(node.right, path)
    return dfs(root, "")`,
      steps: [
        {
          title: "Call dfs(1, '')",
          body:
            "Same DFS, but now each leaf converts its own path and returns the number upward - no global list. `path` is still a string passed down the recursion.\n\nStart at the root with the empty path.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "index 0, path=''", state: "active" }],
            },
            { kind: "vars", items: [{ name: "path", value: '""' }] },
          ],
        },
        {
          title: "Root: path = '' + '1' = '1'",
          body:
            "Extend the path with the root's bit. Index 0 has children, so it is not a leaf: both subtrees will be explored and their totals added.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            { kind: "calc", label: "extend the path", left: '""', op: "+", right: '"1"', result: '"1"' },
            { kind: "vars", items: [{ name: "is leaf?", value: "no - has children" }] },
          ],
        },
        {
          title: "Left: path = '1' + '0' = '10'",
          body:
            "The left child receives `\"1\"` and extends it with its own bit. It has children too (3 and 4), so it keeps recursing.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited", tag: "i=0" },
                { label: "0", parent: 0, side: "L", state: "active", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 1, path='1'", state: "active" },
                { name: "dfs", args: "index 0, path=''", state: "waiting" },
              ],
            },
            { kind: "calc", left: '"1"', op: "+", right: '"0"', result: '"10"' },
          ],
        },
        {
          title: "Leaf 0: path = '10' + '0' = '100'",
          body:
            "One level deeper: index 3 has no children, so its path is complete: `\"100\"`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "active", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 3, path='10'", state: "active" },
                { name: "dfs", args: "index 1, path='1'", state: "waiting" },
                { name: "dfs", args: "index 0, path=''", state: "waiting" },
              ],
            },
            { kind: "calc", left: '"10"', op: "+", right: '"0"', result: '"100"' },
          ],
        },
        {
          title: "Leaf → convert '100' to 4",
          body:
            "A leaf returns `int(path, 2)` instead of recursing. `\"100\"` in base 2 is `1·4 + 0·2 + 0·1 = 4`.\n\nThat 4 is the return value of this whole subtree call.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "found", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 3, path='100'", state: "returning" },
                { name: "dfs", args: "index 1, path='1'", state: "waiting" },
                { name: "dfs", args: "index 0, path=''", state: "waiting" },
              ],
            },
            { kind: "calc", label: "convert the leaf", left: '"100"', op: "→", right: "1·4 + 0·2 + 0·1", result: "4" },
          ],
        },
        {
          title: "Sibling leaf: '10' + '1' = '101'",
          body:
            "Index 3 is done, so its parent visits the right child (index 4) with the same `\"10\"`. The path becomes `\"101\"`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "visited", tag: "i=3" },
                { label: "1", parent: 1, side: "R", state: "active", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 4, path='10'", state: "active" },
                { name: "dfs", args: "index 1, path='1'", state: "waiting" },
                { name: "dfs", args: "index 0, path=''", state: "waiting" },
              ],
            },
            { kind: "calc", left: '"10"', op: "+", right: '"1"', result: '"101"' },
          ],
        },
        {
          title: "Leaf → convert '101' to 5",
          body:
            "`\"101\"` in base 2 is `1·4 + 0·2 + 1·1 = 5`. Both leaves of index 1 have now returned - 4 and 5.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", state: "found", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 4, path='101'", state: "returning" },
                { name: "dfs", args: "index 1, path='10'", state: "waiting" },
                { name: "dfs", args: "index 0, path=''", state: "waiting" },
              ],
            },
            { kind: "calc", label: "convert the leaf", left: '"101"', op: "→", right: "1·4 + 0·2 + 1·1", result: "5" },
          ],
        },
        {
          title: "Node 0 returns 4 + 5 = 9",
          body:
            "The parent adds the two returned values: `dfs(left) + dfs(right) = 4 + 5 = 9`.\n\nThe whole left subtree is now summarized by one number, and its frame returns 9 to the root.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", state: "found", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "found", tag: "i=3" },
                { label: "1", parent: 1, side: "R", state: "found", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 1 → returns 9", state: "returning" },
                { name: "dfs", args: "index 0, path=''", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right subtree: '11' → 6 + 7 = 13",
          body:
            "The root's right child (index 2) gets the path `\"1\" + \"1\" = \"11\"`. Its leaves at indexes 5 and 6 convert to `int(\"110\", 2) = 6` and `int(\"111\", 2) = 7`, so this subtree returns `6 + 7 = 13`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", state: "active", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", state: "found", tag: "i=5" },
                { label: "1", parent: 2, side: "R", state: "found", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "hash",
              label: "leaf values",
              entries: [
                { key: '"110"', value: "6", state: "found" },
                { key: '"111"', value: "7", state: "found" },
              ],
            },
            { kind: "calc", left: "6", op: "+", right: "7", result: "13" },
          ],
        },
        {
          title: "Root: 9 + 13 = 22",
          body:
            "Finally the root adds both subtree totals: `9 + 13 = 22`. Each leaf was converted exactly once and no path list was kept - only `h` strings live at a time.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "13", result: "22", verdict: "match" },
            { kind: "answer", label: "return", value: "22", sub: "9 + 13 · O(n·h) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "carry-the-value",
      name: "Carry the value",
      tagline: "val = val * 2 + bit: shift the number left and append the bit, no strings at all.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node, val):",
        "    if node is None: return 0",
        "    val = val * 2 + node.val",
        "    if node is a leaf: return val",
        "    return dfs(node.left, val) + dfs(node.right, val)",
        "return dfs(root, 0)",
      ],
      code: `def sum_root_to_leaf(root):
    def dfs(node, val):
        if node is None:
            return 0
        val = val * 2 + node.val
        if node.left is None and node.right is None:
            return val
        return dfs(node.left, val) + dfs(node.right, val)
    return dfs(root, 0)`,
      steps: [
        {
          title: "Call dfs(1, 0)",
          body:
            "The string was only ever used to compute a number - so compute the number directly. Pass `val` down and update it with `val = val * 2 + node.val`: every level shifts the bits left and appends the new bit.\n\nStart at the root with `val = 0`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "index 0, val=0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "val", value: "0" }] },
          ],
        },
        {
          title: "Root: val = 0×2 + 1 = 1",
          body:
            "Shift and add: `0 * 2 + 1 = 1`. Index 0 has children, so it is not a leaf - the value is passed down, not returned.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            { kind: "calc", left: "0 × 2", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "is leaf?", value: "no - has children" }] },
          ],
        },
        {
          title: "Left: val = 1×2 + 0 = 2",
          body:
            "The left child receives 1 and appends its bit 0: `1 * 2 + 0 = 2`. In binary that is `10` - the same path string as before, now kept as an integer.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited", tag: "i=0" },
                { label: "0", parent: 0, side: "L", state: "active", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 1, val=1", state: "active" },
                { name: "dfs", args: "index 0, val=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 × 2", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "Left leaf: val = 2×2 + 0 = 4",
          body:
            "One more level: `2 * 2 + 0 = 4`. Index 3 is a leaf, so this value is the final number of that path (`100` = 4).",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "active", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 3, val=2", state: "active" },
                { name: "dfs", args: "index 1, val=1", state: "waiting" },
                { name: "dfs", args: "index 0, val=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2 × 2", op: "+", right: "0", result: "4" },
            { kind: "vars", items: [{ name: "is leaf?", value: "yes - no children", state: "found" }] },
          ],
        },
        {
          title: "Leaf → return 4",
          body:
            "At a leaf `dfs` returns `val` directly - no more recursion. The frame pops with 4.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "found", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 3 → returns 4", state: "returning" },
                { name: "dfs", args: "index 1, val=1", state: "waiting" },
                { name: "dfs", args: "index 0, val=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Right leaf: val = 2×2 + 1 = 5",
          body:
            "The sibling at index 4 starts from the same 2 (its parent's value) and appends bit 1: `2 * 2 + 1 = 5`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "visited", tag: "i=3" },
                { label: "1", parent: 1, side: "R", state: "active", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 4, val=2", state: "active" },
                { name: "dfs", args: "index 1, val=1", state: "waiting" },
                { name: "dfs", args: "index 0, val=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2 × 2", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Leaf → return 5",
          body:
            "Same return line: the leaf hands 5 back to its parent.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", state: "found", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 4 → returns 5", state: "returning" },
                { name: "dfs", args: "index 1, val=1", state: "waiting" },
                { name: "dfs", args: "index 0, val=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Node 0 adds: 4 + 5 = 9",
          body:
            "Now the parent combines both subtree results: `4 + 5 = 9`. That single number represents the entire left subtree.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", state: "found", tag: "i=1" },
                { label: "1", parent: 0, side: "R", tag: "i=2" },
                { label: "0", parent: 1, side: "L", state: "found", tag: "i=3" },
                { label: "1", parent: 1, side: "R", state: "found", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 1 → returns 9", state: "returning" },
                { name: "dfs", args: "index 0, val=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right child: val = 1×2 + 1 = 3",
          body:
            "The root's right child gets `val = 1` and appends bit 1: `1 * 2 + 1 = 3` (`11` in binary).",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited", tag: "i=0" },
                { label: "0", parent: 0, side: "L", state: "visited", tag: "i=1" },
                { label: "1", parent: 0, side: "R", state: "active", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", tag: "i=5" },
                { label: "1", parent: 2, side: "R", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "index 2, val=1", state: "active" },
                { name: "dfs", args: "index 0, val=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 × 2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Right leaves: 6 and 7 → 13",
          body:
            "From `val = 3` the two leaves compute `3 * 2 + 0 = 6` and `3 * 2 + 1 = 7`. Their parent adds them: `6 + 7 = 13`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=0" },
                { label: "0", parent: 0, side: "L", tag: "i=1" },
                { label: "1", parent: 0, side: "R", state: "found", tag: "i=2" },
                { label: "0", parent: 1, side: "L", tag: "i=3" },
                { label: "1", parent: 1, side: "R", tag: "i=4" },
                { label: "0", parent: 2, side: "L", state: "found", tag: "i=5" },
                { label: "1", parent: 2, side: "R", state: "found", tag: "i=6" },
              ],
              caption: "index 0 is the root · children of i sit at 2i+1 and 2i+2",
            },
            {
              kind: "hash",
              label: "leaf values",
              entries: [
                { key: '"110"', value: "6", state: "found" },
                { key: '"111"', value: "7", state: "found" },
              ],
            },
            { kind: "calc", left: "6", op: "+", right: "7", result: "13" },
          ],
        },
        {
          title: "Root: 9 + 13 = 22",
          body:
            "The root adds the two subtree totals: `9 + 13 = 22`. Every node was visited once and no strings were built - `O(n)` time with only `O(h)` stack.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "13", result: "22", verdict: "match" },
            { kind: "answer", label: "return", value: "22", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
