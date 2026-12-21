import type { CellState, Lesson } from "../../lib/types";

const TREE = [1, 2, 3, "∅", "∅", 4, 5];
const LABELS = ["root", "L", "R", "LL", "LR", "RL", "RR"];
const TOKENS = ["1", "2", "#", "#", "3", "4", "#", "#", "5", "#", "#"];

/** Marks the first `count` tokens as already consumed. */
const consumed = (count: number): Record<number, CellState> => {
  const states: Record<number, CellState> = {};
  for (let i = 0; i < count; i++) states[i] = "muted";
  return states;
};

export const serializeAndDeserializeBinaryTree: Lesson = {
  question: 297,
  statement:
    "Design a codec for binary trees: `serialize(root)` encodes a tree into a string and `deserialize(data)` rebuilds exactly the same tree from that string. The format is yours to design - values are integers and the empty tree must round-trip too.",
  example: {
    input: "root = [1,2,3,null,null,4,5]",
    output: "[1,2,3,null,null,4,5]",
    explanation:
      'serialize gives "1,2,#,#,3,4,#,#,5,#,#" (preorder, # = empty child) and deserialize rebuilds the same tree.',
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Design", "String"],
  approaches: [
    {
      id: "preorder-markers",
      name: "Preorder with # markers",
      tagline: "Write each node, then its left and right subtree; an empty child is the marker #.",
      time: "O(n)",
      space: "O(h) for the recursion",
      pseudocode: [
        "serialize(node):",
        "    if node is None:",
        '        emit "#"',
        "        return",
        "    emit str(node.val)",
        "    serialize(node.left)",
        "    serialize(node.right)",
        "deserialize():",
        "    val = next token",
        '    if val == "#":',
        "        return None",
        "    node = TreeNode(int(val))",
        "    node.left = deserialize()",
        "    node.right = deserialize()",
        "    return node",
      ],
      code: `def serialize(root):
    parts = []
    def dfs(node):
        if node is None:
            parts.append("#")
            return
        parts.append(str(node.val))
        dfs(node.left)
        dfs(node.right)
    dfs(root)
    return ",".join(parts)

def deserialize(data):
    tokens = iter(data.split(","))
    def build():
        val = next(tokens)
        if val == "#":
            return None
        node = TreeNode(int(val))
        node.left = build()
        node.right = build()
        return node
    return build()`,
      steps: [
        {
          title: "Preorder: root first",
          body:
            "Serialization is a traversal that writes tokens. In preorder the node itself is written before its children, and every empty child becomes the marker `#`.\n\nStart at 1: it is not `None`, so its value is written and the walk goes left.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "node is None?", value: "no" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1)", state: "active" }] },
            { kind: "array", label: "parts", values: ["1"], states: { 0: "active" }, caption: "tokens written so far" },
          ],
        },
        {
          title: "Node 2, then # for both empty children",
          body:
            "Left of 1 is 2: write `2`, then recurse into its left - empty, so `#` - and its right - empty, so `#`.\n\nNode 2 is finished, so the walk returns to 1 and continues with 1's right child.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "visited", 1: "active", 3: "compare", 4: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", state: "returning" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "parts",
              values: ["1", "2", "#", "#"],
              states: { 1: "active", 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "Node 3, then node 4",
          body:
            "1's right child is 3 → write `3` and recurse left to 4 → write `4`. Both children of 4 are empty: `#`, `#`.\n\nTokens so far: `1,2,#,#,3,4,#,#`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "visited", 1: "visited", 2: "active", 5: "active", 6: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", state: "returning" },
                { name: "dfs(3)", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "parts",
              values: ["1", "2", "#", "#", "3", "4", "#", "#"],
              states: { 4: "active", 5: "active", 6: "active", 7: "active" },
            },
          ],
        },
        {
          title: "Node 5 closes the string",
          body:
            "Back at 3, its right child is 5 → write `5`, then `#` for each empty child. The root's frame finishes too.\n\nFinal string: `1,2,#,#,3,4,#,#,5,#,#`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "visited", 1: "visited", 2: "visited", 5: "visited", 6: "active" },
            },
            {
              kind: "array",
              label: "parts",
              values: TOKENS,
              states: { 8: "active", 9: "active", 10: "active" },
            },
            { kind: "vars", items: [{ name: "serialized", value: '"1,2,#,#,3,4,#,#,5,#,#"', state: "found" }] },
          ],
        },
        {
          title: "Decode: token 1 → node 1",
          body:
            "Deserialization reads the tokens in the same order. Take `1`: it is not `#`, so create `TreeNode(1)` and immediately build its left subtree.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "array", label: "tokens", values: TOKENS, states: { 0: "active" } },
            { kind: "frames", label: "call stack", frames: [{ name: "build()", args: "token 1", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "val", value: '"1"' },
                { name: "val == '#'?", value: "no" },
                { name: "node", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Token 2 → left of 1",
          body:
            "`node.left = build()` reads `2` and creates the node. The walk now descends into 2's own left child before 1 gets its right child.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "array", label: "tokens", values: TOKENS, states: { 0: "muted", 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build()", args: "token 2", state: "active" },
                { name: "build()", args: "left of 1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "attached", value: "2 → left of 1", state: "new" }] },
          ],
        },
        {
          title: "Tokens # # → both children of 2 are None",
          body:
            "The next two markers close node 2: `#` means no left child, `#` means no right child, so `build()` returns `None` both times. Node 2 is complete and stays attached as 1's left child.\n\nThe next token belongs to 1's right child.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: TOKENS,
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "left of 2", value: "None" },
                { name: "right of 2", value: "None" },
                { name: "2 returns", value: "complete", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Token 3 → right of 1",
          body:
            "Node 2 returned, so 1's left slot is filled. Now `node.right = build()` reads `3` - another node - and descends into 3's left child.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            { kind: "array", label: "tokens", values: TOKENS, states: { ...consumed(4), 4: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build()", args: "token 3", state: "active" },
                { name: "build()", args: "right of 1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "attached", value: "3 → right of 1", state: "new" }] },
          ],
        },
        {
          title: "Token 4 → left of 3",
          body: "`4` is a node, so it becomes 3's left child. Its own left child is the next token.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "array", label: "tokens", values: TOKENS, states: { ...consumed(5), 5: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build()", args: "token 4", state: "active" },
                { name: "build()", args: "left of 3", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "attached", value: "4 → left of 3", state: "new" }] },
          ],
        },
        {
          title: "Tokens # # → 4 has no children",
          body:
            "Both markers return `None`: 4 is a leaf. It is complete, so the walk returns to 3 and moves to 3's right child.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: TOKENS,
              states: { ...consumed(6), 6: "active", 7: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "left of 4", value: "None" },
                { name: "right of 4", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Token 5 → right of 3",
          body: "`5` becomes 3's right child; its left child is next.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            { kind: "array", label: "tokens", values: TOKENS, states: { ...consumed(8), 8: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build()", args: "token 5", state: "active" },
                { name: "build()", args: "right of 3", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "attached", value: "5 → right of 3", state: "new" }] },
          ],
        },
        {
          title: "Tokens # # → the tree is complete",
          body:
            "Both children of 5 are empty, so 5 returns, then 3 returns, then 1 returns. Every token was consumed and every node was rebuilt.\n\n`deserialize(serialize(root))` gives back exactly the original tree.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            { kind: "array", label: "tokens", values: TOKENS, states: consumed(11) },
            {
              kind: "array",
              label: "rebuilt tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "found", 1: "found", 2: "found", 5: "found", 6: "found" },
            },
            {
              kind: "answer",
              label: "round trip",
              value: "[1,2,3,null,null,4,5]",
              sub: 'serialize → "1,2,#,#,3,4,#,#,5,#,#" → deserialize',
            },
          ],
        },
      ],
    },
    {
      id: "level-order-bfs",
      name: "Level order (BFS)",
      tagline: "Queue nodes level by level, write # for every empty child, and rebuild with a queue of parents.",
      time: "O(n)",
      space: "O(w) - the widest level",
      pseudocode: [
        "serialize:",
        "    out, queue = [], deque([root])",
        "    while queue:",
        "        node = queue.popleft()",
        "        if node is None:",
        '            out.append("#")',
        "        else:",
        "            out.append(str(node.val))",
        "            queue.append(node.left)",
        "            queue.append(node.right)",
        '    return ",".join(out)',
        "deserialize:",
        '    tokens = iter(data.split(","))',
        '    node(): val = next(tokens, "#")',
        '            return None if val == "#" else TreeNode(int(val))',
        "    root = node()",
        "    queue = deque([root] if root else [])",
        "    while queue:",
        "        parent = queue.popleft()",
        "        parent.left = node()",
        "        if parent.left: queue.append(parent.left)",
        "        parent.right = node()",
        "        if parent.right: queue.append(parent.right)",
        "    return root",
      ],
      code: `from collections import deque

def serialize(root):
    out, queue = [], deque([root])
    while queue:
        node = queue.popleft()
        if node is None:
            out.append("#")
        else:
            out.append(str(node.val))
            queue.append(node.left)
            queue.append(node.right)
    return ",".join(out)

def deserialize(data):
    tokens = iter(data.split(","))
    def node():
        val = next(tokens, "#")
        return None if val == "#" else TreeNode(int(val))
    root = node()
    queue = deque([root] if root else [])
    while queue:
        parent = queue.popleft()
        parent.left = node()
        if parent.left:
            queue.append(parent.left)
        parent.right = node()
        if parent.right:
            queue.append(parent.right)
    return root`,
      steps: [
        {
          title: "Queue starts with the root",
          body:
            "Breadth-first serialization visits the tree level by level. The queue holds nodes still to visit, and the output collects one token per popped entry.\n\nInitially the queue is just the root.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "tree", values: TREE, indexLabels: LABELS, states: { 0: "active" } },
            { kind: "hash", label: "queue (front → back)", entries: [{ key: "q[0]", value: "1", state: "active" }] },
            { kind: "array", label: "out", values: [] as string[], caption: "nothing written yet" },
          ],
        },
        {
          title: "Pop 1 → emit 1, enqueue 2 and 3",
          body:
            "`popleft()` gives 1: it is not `None`, so write `1` and enqueue both children. The whole next level is now waiting in the queue.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "visited", 1: "compare", 2: "compare" },
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "2", state: "new" },
                { key: "q[1]", value: "3", state: "new" },
              ],
            },
            { kind: "array", label: "out", values: ["1"] },
          ],
        },
        {
          title: "Pop 2 → emit 2, enqueue ∅ ∅",
          body:
            "Node 2 is a value → write `2` and enqueue its two children - both `None`. They are not skipped: they will be popped and written as `#`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "visited", 1: "visited", 3: "compare", 4: "compare" },
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "3" },
                { key: "q[1]", value: "∅" },
                { key: "q[2]", value: "∅", state: "new" },
              ],
            },
            { kind: "array", label: "out", values: ["1", "2"] },
          ],
        },
        {
          title: "The two ∅ entries → # #",
          body:
            "Pop `None` → write `#`. Pop the second `None` → write `#`.\n\nEmpty children are recorded, not omitted - that is what makes the format unambiguous.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "queue after",
              entries: [{ key: "q[0]", value: "3", state: "active" }],
            },
            {
              kind: "array",
              label: "out",
              values: ["1", "2", "#", "#"],
              states: { 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "Pop 3 → emit 3, enqueue 4 and 5",
          body: "`3` is a value: write it and enqueue 4 and 5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "visited", 1: "visited", 2: "active", 5: "compare", 6: "compare" },
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "4", state: "new" },
                { key: "q[1]", value: "5", state: "new" },
              ],
            },
            { kind: "array", label: "out", values: ["1", "2", "#", "#", "3"] },
          ],
        },
        {
          title: "4, 5 and four ∅s → final string",
          body:
            "Pop 4 → `4` with two `None` children; pop 5 → `5` with two `None` children; then four `#`s. Full output: `1,2,3,#,#,4,5,#,#,#,#`.\n\nLeetCode's display format strips the trailing `#`s - the decoder below accepts both, because a missing token defaults to `#`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "out",
              values: TOKENS,
              states: { 5: "active", 6: "active", 7: "active", 8: "active", 9: "active", 10: "active" },
            },
            { kind: "vars", items: [{ name: "serialized", value: '"1,2,3,#,#,4,5,#,#,#,#"', state: "found" }] },
          ],
        },
        {
          title: "Decode: root = token 1",
          body:
            "`node()` reads one token: `1` is not `#`, so it returns `TreeNode(1)`. The queue starts with that root.",
          pseudoLine: 16,
          codeLine: 20,
          visual: [
            { kind: "array", label: "tokens", values: TOKENS, states: { 0: "active" } },
            { kind: "vars", items: [{ name: "root", value: "1", state: "new" }] },
            { kind: "hash", label: "queue", entries: [{ key: "q[0]", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Pop 1 → left = 2, right = 3",
          body:
            "For the parent at the front, read two tokens: `2` becomes the left child and is enqueued, `3` becomes the right child and is enqueued.\n\nChildren enter the queue only when they are real nodes, so the queue always holds the next parents.",
          pseudoLine: 20,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: TOKENS,
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "left of 1", value: "2", state: "new" },
                { name: "right of 1", value: "3", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "2", state: "new" },
                { key: "q[1]", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 2 → left = #, right = #",
          body: "`node()` on `#` returns `None`, so 2 gets no children and nothing is enqueued.",
          pseudoLine: 20,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: TOKENS,
              states: { ...consumed(4), 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "left of 2", value: "None" },
                { name: "right of 2", value: "None" },
              ],
            },
            { kind: "hash", label: "queue after", entries: [{ key: "q[0]", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Pop 3 → left = 4, right = 5",
          body: "Token `4` → left child, token `5` → right child; both enter the queue.",
          pseudoLine: 20,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: TOKENS,
              states: { ...consumed(6), 6: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "left of 3", value: "4", state: "new" },
                { name: "right of 3", value: "5", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "4" },
                { key: "q[1]", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Pop 4 and 5 → four #s → done",
          body:
            "`4` and `5` each read two `#`s and enqueue nothing. The queue empties and the rebuilt root is returned - the same tree we started with.",
          pseudoLine: 24,
          codeLine: 30,
          visual: [
            { kind: "array", label: "tokens", values: TOKENS, states: consumed(11) },
            { kind: "hash", label: "queue", entries: [], emptyHint: "empty - all parents processed" },
            {
              kind: "array",
              label: "rebuilt tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "found", 1: "found", 2: "found", 5: "found", 6: "found" },
            },
            {
              kind: "answer",
              label: "round trip",
              value: "[1,2,3,null,null,4,5]",
              sub: "deserialize(serialize(root))",
            },
          ],
        },
      ],
    },
    {
      id: "iterative-preorder",
      name: "Iterative preorder",
      tagline: "Same preorder markers, but with an explicit stack on both sides - no recursion limit on skewed trees.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "serialize(root):",
        "    parts, stack = [], [root]",
        "    while stack:",
        "        node = stack.pop()",
        "        if node is None:",
        '            parts.append("#")',
        "        else:",
        "            parts.append(str(node.val))",
        "            stack.append(node.right)",
        "            stack.append(node.left)",
        '    return ",".join(parts)',
        "deserialize(data):",
        "    stack = []",
        '    for val in reversed(data.split(",")):',
        '        if val == "#":',
        "            stack.append(None)",
        "        else:",
        "            node = TreeNode(int(val))",
        "            node.left = stack.pop()",
        "            node.right = stack.pop()",
        "            stack.append(node)",
        "    return stack[0]",
      ],
      code: `def serialize(root):
    parts, stack = [], [root]
    while stack:
        node = stack.pop()
        if node is None:
            parts.append("#")
        else:
            parts.append(str(node.val))
            stack.append(node.right)
            stack.append(node.left)
    return ",".join(parts)

def deserialize(data):
    stack = []
    for val in reversed(data.split(",")):
        if val == "#":
            stack.append(None)
        else:
            node = TreeNode(int(val))
            node.left = stack.pop()
            node.right = stack.pop()
            stack.append(node)
    return stack[0]`,
      steps: [
        {
          title: "Stack starts with the root",
          body:
            "An explicit stack replaces recursion. Preorder wants the left child first, and a stack is last-in first-out - so the right child must be pushed before the left one.\n\nStart with just the root on the stack.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "array", label: "tree", values: TREE, indexLabels: LABELS, states: { 0: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            { kind: "array", label: "parts", values: [] as string[] },
          ],
        },
        {
          title: "Pop 1 → emit 1, push 3 then 2",
          body:
            "Pop `1`, write `1`. Push right (`3`) first, then left (`2`): `2` ends up on top and is processed next - exactly preorder.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "visited", 1: "compare", 2: "compare" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "parts", values: ["1"] },
          ],
        },
        {
          title: "Pop 2 → emit 2, push ∅ ∅",
          body:
            "Pop `2`, write `2`, then push its right `None` and its left `None`. Both are on the stack now, the left one on top.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "visited", 1: "visited", 3: "compare", 4: "compare" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "∅" }, { value: "∅", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "parts", values: ["1", "2"] },
          ],
        },
        {
          title: "Pop ∅ twice → # #",
          body:
            "Each `None` pops and writes a `#`. After two pops the stack is back to `[3]` and the markers for 2 are complete.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "parts",
              values: ["1", "2", "#", "#"],
              states: { 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "Pop 3 → emit 3, push 5 then 4",
          body: "Pop `3`, write `3`, push right `5` then left `4`. Top is 4, so its subtree is finished before 5.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 2: "visited", 5: "compare", 6: "compare" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "5" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "parts", values: ["1", "2", "#", "#", "3"] },
          ],
        },
        {
          title: "4 then 5: two more markers each",
          body:
            "Pop 4 → write `4`, push ∅ ∅ → two pops write `# #`. Pop 5 → write `5`, push ∅ ∅ → two more `#`. The stack empties.\n\nFinal string: `1,2,#,#,3,4,#,#,5,#,#` - identical to the recursive version.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "array",
              label: "parts",
              values: TOKENS,
              states: { 5: "active", 6: "active", 7: "active", 8: "active", 9: "active", 10: "active" },
            },
            { kind: "vars", items: [{ name: "serialized", value: '"1,2,#,#,3,4,#,#,5,#,#"', state: "found" }] },
          ],
        },
        {
          title: "Decode from the right: # # → None, None",
          body:
            "Decoding scans the tokens in reverse. A marker simply pushes `None`; a value will pop two entries - the roots of its subtrees - and push itself.\n\nThe first two reversed tokens are `#`, `#`.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tokens (read right → left)",
              values: [...TOKENS].reverse(),
              states: { 0: "active", 1: "active" },
              caption: "reversed order: # # 5 # # 4 3 # # 2 1",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "None" }, { value: "None", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Token 5 → node 5",
          body:
            "A value pops two entries and makes them its children: `node.left = None`, `node.right = None`, then the node itself is pushed.\n\nThe stack now holds the finished subtree 5.",
          pseudoLine: 19,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tokens (read right → left)",
              values: [...TOKENS].reverse(),
              states: { ...consumed(2), 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped for left", value: "None" },
                { name: "popped for right", value: "None" },
                { name: "pushed", value: "5", state: "new" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "5" }], topLabel: "top" },
          ],
        },
        {
          title: "4 gets its two Nones",
          body:
            "Next `#`, `#` push two more `None`s, then `4` pops them: 4 is a leaf. Stack after: `[5, 4]`.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tokens (read right → left)",
              values: [...TOKENS].reverse(),
              states: { ...consumed(5), 5: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "5" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Token 3: left = 4, right = 5",
          body:
            "Now the payoff of scanning in reverse: when `3` pops, the entries on the stack are its two finished subtrees. `4` was pushed last, so it is popped first and becomes the LEFT child; `5` becomes the right child.\n\nStack after: `[3]`.",
          pseudoLine: 19,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tokens (read right → left)",
              values: [...TOKENS].reverse(),
              states: { ...consumed(6), 6: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped for left", value: "4", state: "active" },
                { name: "popped for right", value: "5" },
                { name: "pushed", value: "3", state: "new" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "3" }], topLabel: "top" },
          ],
        },
        {
          title: "2, then 1 → the original tree",
          body:
            "`# #` push two `None`s, `2` consumes them, then `1` pops `2` as its left child and `3` as its right child. One entry remains on the stack: the root.\n\nRound trip complete.",
          pseudoLine: 19,
          codeLine: 20,
          visual: [
            { kind: "array", label: "tokens (read right → left)", values: [...TOKENS].reverse(), states: consumed(11) },
            {
              kind: "array",
              label: "rebuilt tree",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "found", 1: "found", 2: "found", 5: "found", 6: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "found" }], topLabel: "top" },
            {
              kind: "answer",
              label: "round trip",
              value: "[1,2,3,null,null,4,5]",
              sub: "O(n) time · O(h) space · no recursion limit",
            },
          ],
        },
      ],
    },
  ],
};
