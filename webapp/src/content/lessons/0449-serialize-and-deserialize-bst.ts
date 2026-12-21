import type { Lesson } from "../../lib/types";

export const serializeDeserializeBST: Lesson = {
  question: 449,
  statement:
    "Design a codec for a binary search tree: `serialize(root)` encodes the tree as one string, and `deserialize(data)` rebuilds the tree from that string. The encoded string may use any format, and the decoded tree must be identical to the original.",
  example: {
    input: "root = [2, 1, 3]",
    output: "[2, 1, 3]",
    explanation: 'serialize can return "2 1 3"; deserialize("2 1 3") rebuilds 2 with left child 1 and right child 3.',
  },
  tags: ["String", "Tree", "Depth-First Search", "Breadth-First Search", "Design", "Binary Search Tree", "Binary Tree"],
  approaches: [
    {
      id: "level-order",
      name: "Level order + markers",
      tagline: "Write the tree row by row, using # for every missing child, then refill from the same queue.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "out, q = [], [root]",
        "while q:",
        "    node = q.pop(0)",
        '    out.append("#" if node is None else str(node.val))',
        "    if node: q += [node.left, node.right]",
        'return ",".join(out)',
        "# ---- deserialize ----",
        'toks = data.split(",")',
        "root = TreeNode(int(toks[0])); q, i = [root], 1",
        "while q:",
        "    node = q.pop(0)",
        '    if toks[i] != "#": node.left = TreeNode(int(toks[i])); q.append(node.left)',
        "    i += 1",
        '    if toks[i] != "#": node.right = TreeNode(int(toks[i])); q.append(node.right)',
        "    i += 1",
        "return root",
      ],
      code: `def serialize(root):
    out, q = [], [root]
    while q:
        node = q.pop(0)
        out.append("#" if node is None else str(node.val))
        if node:
            q += [node.left, node.right]
    return ",".join(out)

def deserialize(data):
    if not data or data[0] == "#":
        return None
    toks = data.split(",")
    root = TreeNode(int(toks[0]))
    q, i = [root], 1
    while q:
        node = q.pop(0)
        if toks[i] != "#":
            node.left = TreeNode(int(toks[i]))
            q.append(node.left)
        i += 1
        if toks[i] != "#":
            node.right = TreeNode(int(toks[i]))
            q.append(node.right)
        i += 1
    return root`,
      steps: [
        {
          title: "Row by row, holes included",
          body:
            "Serializing is a walk that keeps every position. Level order pops a node, writes it, and queues its children - even missing ones. A missing child is written as `#`, so the decoder can tell a hole from the end of the string.\n\nThe tree is `[2, 1, 3]`: 2 is the root, 1 is 2's left child and 3 is 2's right child.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "active" },
              caption: "index 0 = root 2 · index 1 = 1 (2.left) · index 2 = 3 (2.right)",
            },
            { kind: "array", label: "queue (front → back)", values: [2], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "out", value: "[]" }] },
          ],
        },
        {
          title: 'Pop 2 → write "2"',
          body:
            "The front of the queue is 2. Append `str(2)` to `out`, then queue both children: 1 on the left and 3 on the right.\n\nEvery node is written exactly once, and children keep the level order.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "active", 2: "active" },
              caption: "2 is written · 1 and 3 enter the queue",
            },
            { kind: "array", label: "queue (front → back)", values: [1, 3] },
            { kind: "array", label: "out", values: ["2"], states: { 0: "found" } },
          ],
        },
        {
          title: "1 is a leaf - queue two holes",
          body:
            "Next is 1. It is written, and its two empty slots are queued as `None`. That is the point of the markers: holes are queued exactly like real nodes, so positions never shift.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "visited" },
              caption: "1 has no children - both slots are None",
            },
            { kind: "array", label: "queue (front → back)", values: [3, "None", "None"] },
            { kind: "array", label: "out", values: ["2", "1"], states: { 1: "found" } },
          ],
        },
        {
          title: "3 queues two more holes",
          body:
            "Same for 3: write it, queue two more `None`s. The queue now holds four holes - the next level is completely empty.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "array", label: "queue (front → back)", values: ["None", "None", "None", "None"] },
            { kind: "array", label: "out", values: ["2", "1", "3"], states: { 2: "found" } },
          ],
        },
        {
          title: "Holes become #",
          body:
            "A `None` is written as `#` and queues nothing, because `None` has no children. Four holes produce four markers, and the queue is empty - the loop stops.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "muted", 1: "muted", 2: "muted" },
              caption: "all real nodes already written",
            },
            { kind: "vars", items: [{ name: "queue", value: "empty" }] },
            {
              kind: "array",
              label: "out",
              values: ["2", "1", "3", "#", "#", "#", "#"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted", 6: "muted" },
            },
          ],
        },
        {
          title: 'Join into "2,1,3,#,#,#,#"',
          body:
            "Tokens are joined with commas. Trailing markers are redundant for this tree, but a uniform format means the decoder never has to special-case the end of the string.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "serialized data",
              values: ["2", "1", "3", "#", "#", "#", "#"],
              caption: 'joined → "2,1,3,#,#,#,#"',
            },
          ],
        },
        {
          title: "Decode: first token is the root",
          body:
            "`deserialize` splits the string back into tokens. The first token is the root - here 2 - so create node 2 and queue it. `i` points at the next unread token.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree being rebuilt",
              values: [2],
              states: { 0: "active" },
              caption: "root 2 · children still unknown",
            },
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "3", "#", "#", "#", "#"],
              states: { 0: "found" },
            },
            { kind: "array", label: "queue", values: [2] },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "Attach 1 as 2's left child",
          body:
            "Pop 2. The token at `i` is 1, not `#`, so build `TreeNode(1)` and attach it as 2's left child. New nodes join the queue so their own children can be filled later.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree being rebuilt",
              values: [2, 1],
              states: { 0: "visited", 1: "active" },
              caption: "1 attached as 2.left",
            },
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "3", "#", "#", "#", "#"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "array", label: "queue", values: [1] },
            { kind: "vars", items: [{ name: "i", value: "2" }] },
          ],
        },
        {
          title: "Attach 3 as 2's right child",
          body:
            "The next token is 3 → 2's right child. The queue holds `[1, 3]`: children are completed in the same level order they were written.",
          pseudoLine: 14,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "tree being rebuilt",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              caption: "3 attached as 2.right",
            },
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "3", "#", "#", "#", "#"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "array", label: "queue", values: [1, 3] },
            { kind: "vars", items: [{ name: "i", value: "3" }] },
          ],
        },
        {
          title: "Markers leave 1 and 3 childless",
          body:
            "For node 1 the next two tokens are `#` and `#` → both children stay `None`. Node 3 gets the same treatment, the queue empties and decoding stops.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree being rebuilt",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "1 and 3 got no children - the markers said so",
            },
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "3", "#", "#", "#", "#"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted", 6: "muted" },
            },
            { kind: "vars", items: [{ name: "queue", value: "empty" }, { name: "i", value: "7" }] },
          ],
        },
        {
          title: "Round-trip complete",
          body:
            "The rebuilt tree has the same values and the same shape as the original. Each node is written once and read once, so both directions are `O(n)`.",
          pseudoLine: 16,
          codeLine: 26,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 1, 3]", sub: "same tree in, same tree out" },
          ],
        },
      ],
    },
    {
      id: "preorder-markers",
      name: "Preorder + markers",
      tagline: "Write a node, then its whole left subtree, then its right - with # for every empty child.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "# serialize: node, then left, then right",
        "walk(node):",
        '    if node is None: out.append("#"); return',
        "    out.append(str(node.val))",
        "    walk(node.left)",
        "    walk(node.right)",
        "# deserialize: read tokens in the same order",
        "build():",
        "    tok = next(tokens)",
        '    if tok == "#": return None',
        "    node = TreeNode(int(tok))",
        "    node.left = build()",
        "    node.right = build()",
        "    return node",
      ],
      code: `def serialize(root):
    out = []

    def walk(node):
        if not node:
            out.append("#")
            return
        out.append(str(node.val))
        walk(node.left)
        walk(node.right)

    walk(root)
    return ",".join(out)

def deserialize(data):
    toks = iter(data.split(","))

    def build():
        tok = next(toks)
        if tok == "#":
            return None
        node = TreeNode(int(tok))
        node.left = build()
        node.right = build()
        return node

    return build()`,
      steps: [
        {
          title: "Node first, subtrees after",
          body:
            "Preorder writes a node, then its whole left subtree, then its right subtree. With a `#` for every empty child the token stream is unambiguous: the decoder consumes it in exactly the same order.\n\nTree `[2, 1, 3]`: 2 with children 1 and 3, both leaves.",
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "active" },
              caption: "index 0 = root 2 · index 1 = 1 · index 2 = 3",
            },
            { kind: "vars", items: [{ name: "out", value: "[]" }] },
          ],
        },
        {
          title: 'Visit 2 → write "2"',
          body:
            "`walk(2)` appends 2 before descending, so the root always comes first. Then the recursion goes left.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "active", 1: "compare" },
              caption: "2 written · next stop is its left child 1",
            },
            { kind: "array", label: "out", values: ["2"], states: { 0: "found" } },
          ],
        },
        {
          title: 'Visit 1 → write "1"',
          body:
            "`walk(1)` appends 1, then recurses left again - into an empty subtree.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "array", label: "out", values: ["2", "1"], states: { 1: "found" } },
          ],
        },
        {
          title: "1 is a leaf → two #s",
          body:
            "`1.left` is `None` → write `#` and return. Back in 1's frame, `1.right` is `None` too → another `#`.\n\nA leaf always emits exactly two markers - that is how the decoder knows both child slots are finished.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "visited" },
              caption: "1 has no children",
            },
            {
              kind: "array",
              label: "out",
              values: ["2", "1", "#", "#"],
              states: { 2: "muted", 3: "muted" },
            },
          ],
        },
        {
          title: 'Back to 2: right subtree → write "3"',
          body:
            "The left subtree of 2 is fully written, so the recursion continues with `2.right = 3`. 3 is appended next.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "array", label: "out", values: ["2", "1", "#", "#", "3"], states: { 4: "found" } },
          ],
        },
        {
          title: "3 is a leaf → final string",
          body:
            "Two more markers for 3 and the walk is done: `2,1,#,#,3,#,#`.\n\nThe markers alone encode the shape - no lengths, no field names, just values and holes.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "serialized data",
              values: ["2", "1", "#", "#", "3", "#", "#"],
              caption: 'join with commas → "2,1,#,#,3,#,#"',
            },
          ],
        },
        {
          title: "Decode: first token → root",
          body:
            "`build` reads one token: if it is a value, make a node and then ask for its left child and its right child in turn.\n\nThe first token is 2, so the root is 2.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "tree being rebuilt",
              values: [2],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "#", "#", "3", "#", "#"],
              states: { 0: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "reads 2", state: "active" }],
            },
          ],
        },
        {
          title: "Next token 1 → left child",
          body:
            "The left `build()` call reads the next token, 1, and creates 2's left child. Its own two children will be read before 2's right side is touched.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "tree being rebuilt",
              values: [2, 1],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "#", "#", "3", "#", "#"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "reads 1", state: "active" },
                { name: "build", args: "2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Two #s → 1 is a leaf",
          body:
            "For node 1, the next two tokens are `#` and `#` → both children are `None`. The frame returns 1 to its parent.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree being rebuilt",
              values: [2, 1],
              states: { 0: "visited", 1: "found" },
            },
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "#", "#", "3", "#", "#"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "returned", value: "1 (left child done)" }] },
          ],
        },
        {
          title: "Next token 3 → right child",
          body:
            "Now 2's right `build()` runs and reads 3. Exactly the same order as the serialization - that symmetry is the whole idea.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "tree being rebuilt",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "found", 2: "active" },
            },
            {
              kind: "array",
              label: "tokens",
              values: ["2", "1", "#", "#", "3", "#", "#"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "found" },
            },
          ],
        },
        {
          title: "Last two #s → round-trip done",
          body:
            "3 also gets two markers, so it is a leaf. The token stream is exhausted exactly when the recursion finishes.\n\nEvery node produced one token and every marker one token: `O(n)` time and `O(n)` space.",
          pseudoLine: 14,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 1, 3]", sub: "preorder + markers rebuilt it exactly" },
          ],
        },
      ],
    },
    {
      id: "preorder-bounds",
      name: "Preorder within bounds",
      tagline: "The BST order carries the shape: each value must fit the open range handed down by its ancestors.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "# serialize: preorder visits node, left, right",
        "walk(node): if node: out.append(node.val); walk(node.left); walk(node.right)",
        "# deserialize",
        "vals = deque(int(v) for v in data.split())",
        "build(low, high):",
        "    if not vals: return None",
        "    if not (low < vals[0] < high): return None    # peek - do not pop",
        "    val = vals.popleft()",
        "    node = TreeNode(val)",
        "    node.left = build(low, val)",
        "    node.right = build(val, high)",
        "    return node",
        'return build(float("-inf"), float("inf"))',
      ],
      code: `def serialize(root):
    out = []

    def walk(node):
        if node:
            out.append(str(node.val))
            walk(node.left)
            walk(node.right)

    walk(root)
    return " ".join(out)

def deserialize(data):
    if not data:
        return None
    vals = deque(int(v) for v in data.split())

    def build(low, high):
        if not vals or not (low < vals[0] < high):
            return None
        val = vals.popleft()
        node = TreeNode(val)
        node.left = build(low, val)
        node.right = build(val, high)
        return node

    return build(float("-inf"), float("inf"))`,
      steps: [
        {
          title: "No markers needed for a BST",
          body:
            "In a BST, preorder is enough: 2 comes first, then everything smaller (1) must be its left subtree, then everything larger (3) its right subtree. Markers would be redundant.\n\nSerialize by walking preorder and joining the values: `2 1 3`.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "preorder visit order: 2, then 1, then 3",
            },
            {
              kind: "array",
              label: "serialized data",
              values: ["2", "1", "3"],
              caption: 'joined with spaces → "2 1 3" (no # at all)',
            },
          ],
        },
        {
          title: "Decode: build(-∞, +∞)",
          body:
            "Decoding walks the values in the same order, but carries an **open range** `(low, high)` for each call. The root has no ancestors, so its range is everything.\n\n`vals` holds the remaining values.",
          pseudoLine: 13,
          codeLine: 27,
          visual: [
            { kind: "array", label: "vals (front = next)", values: [2, 1, 3] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "low=-∞, high=+∞", state: "active" }],
            },
          ],
        },
        {
          title: "Check 2 against (-∞, +∞)",
          body:
            "Before touching `vals`, test the front value: is `-∞ < 2 < +∞`? Yes. The check passes, so this call may consume the value.",
          pseudoLine: 7,
          codeLine: 19,
          note: {
            kind: "tip",
            title: "Peek, do not pop",
            text: "The test reads vals[0] without removing it. A value that fails the test must stay for an ancestor's other subtree.",
          },
          visual: [
            { kind: "array", label: "vals (front = next)", values: [2, 1, 3], states: { 0: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "low", value: "-∞" },
                { name: "high", value: "+∞" },
                { name: "next", value: "2" },
                { name: "inside?", value: "yes", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "low=-∞, high=+∞", state: "active" }],
            },
          ],
        },
        {
          title: "Pop 2 → root",
          body:
            "The check passed, so pop 2 and create the node. Both child calls will inherit one of its bounds: left gets `high = 2`, right gets `low = 2`.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tree being rebuilt",
              values: [2],
              states: { 0: "found" },
            },
            { kind: "array", label: "vals (remaining)", values: [1, 3] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "made 2", state: "active" }],
            },
          ],
        },
        {
          title: "Left call (-∞, 2): check 1",
          body:
            "Recurse left with `high = 2`. The front is 1: is `-∞ < 1 < 2`? Yes - 1 is smaller than its ancestor 2, so it belongs on the left.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            { kind: "array", label: "vals (front = next)", values: [1, 3], states: { 0: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "low", value: "-∞" },
                { name: "high", value: "2" },
                { name: "next", value: "1" },
                { name: "1 < 2?", value: "yes", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=-∞, high=2", state: "active" },
                { name: "build", args: "2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Pop 1 → left child of 2",
          body: "The check passed, so 1 is consumed and attached as 2's left child.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tree being rebuilt",
              values: [2, 1],
              states: { 0: "visited", 1: "found" },
            },
            { kind: "array", label: "vals (remaining)", values: [3] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "made 1", state: "active" },
                { name: "build", args: "2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left of 1: 3 fails high = 1",
          body:
            "1's left call has range `(-∞, 1)`. The front is 3: is `3 < 1`? No - so return `None` **without popping**. 3 stays in `vals`.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "vals (unchanged!)",
              values: [3],
              states: { 0: "compare" },
              caption: "3 was only peeked - it is still here",
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "-∞" },
                { name: "high", value: "1" },
                { name: "next", value: "3" },
                { name: "3 < 1?", value: "no → None", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=-∞, high=1", state: "returning" },
                { name: "build", args: "1", state: "waiting" },
                { name: "build", args: "2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right of 1: 3 fails high = 2",
          body:
            "1's right call has range `(1, 2)`. Is `3 < 2`? No - `None` again, and 3 is still untouched.\n\nSame value, two failed checks, and it has not moved.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "vals (unchanged!)",
              values: [3],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "1" },
                { name: "high", value: "2" },
                { name: "next", value: "3" },
                { name: "3 < 2?", value: "no → None", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=1, high=2", state: "returning" },
                { name: "build", args: "1", state: "waiting" },
                { name: "build", args: "2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right of 2: 3 passes (2, +∞)",
          body:
            "Now the right call of 2 with range `(2, +∞)`. Is `3 > 2`? Yes - 3 is larger than 2, so it finally belongs somewhere: on the right.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            { kind: "array", label: "vals (front = next)", values: [3], states: { 0: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "low", value: "2" },
                { name: "high", value: "+∞" },
                { name: "next", value: "3" },
                { name: "3 > 2?", value: "yes", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=2, high=+∞", state: "active" },
                { name: "build", args: "2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 → right child of 2",
          body: "The check passed, so 3 is consumed and attached as 2's right child.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tree being rebuilt",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "vals", value: "empty" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "made 3", state: "active" },
                { name: "build", args: "2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Empty ranges stop; round-trip done",
          body:
            "3's children call `build(2, 3)` and `build(3, +∞)`, but `vals` is empty → both return `None`. Then every frame unwinds.\n\nEach value is peeked a few times but popped exactly once: `O(n)` time, `O(h)` stack space.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            { kind: "vars", items: [{ name: "vals", value: "empty" }] },
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 1, 3]", sub: "O(n) time · O(h) space · no markers" },
          ],
        },
      ],
    },
  ],
};
