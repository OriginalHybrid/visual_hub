import type { Lesson } from "../../lib/types";

export const serializeDeserializeNAryTree: Lesson = {
  question: 428,
  statement:
    "Design `serialize` and `deserialize` for an N-ary tree: `serialize` turns a tree into one string, and `deserialize` rebuilds the exact same tree from that string. A `Node` holds an integer `val` and a list of `children`. Any encoding is allowed as long as the round trip is lossless.",
  example: {
    input: "root = [1,null,3,2,4,null,5,6]",
    output: "the same tree back: [1,null,3,2,4,null,5,6]",
    explanation:
      "1 has children 3, 2, 4; 3 has children 5, 6. Any string is accepted - the judge only checks that deserialize(serialize(root)) equals root.",
  },
  tags: ["String", "Tree", "Depth-First Search", "Breadth-First Search", "Design", "Recursion"],
  approaches: [
    {
      id: "preorder-markers",
      name: "Preorder with # markers",
      tagline: "Write each node, then its children, then a # that says “children finished”.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node):",
        "    if node is None: return",
        "    out.append(str(node.val))",
        "    for child in node.children:",
        "        dfs(child)",
        "    out.append(\"#\")             # node's children are finished",
        "def serialize(root):",
        "    out = []; dfs(root); return \" \".join(out)",
        "def build():",
        "    token = next(tokens)",
        "    if token == \"#\": return None",
        "    node = Node(int(token), [])",
        "    child = build()",
        "    while child:",
        "        node.children.append(child)",
        "        child = build()",
        "    return node",
        "def deserialize(data):",
        "    tokens = iter(data.split())",
        "    return build() if data else None",
      ],
      code: `def serialize(root):
    out = []
    def dfs(node):
        if not node: return
        out.append(str(node.val))
        for child in node.children:
            dfs(child)
        out.append("#")
    dfs(root)
    return " ".join(out)

def deserialize(data):
    if not data: return None
    tokens = iter(data.split())
    def build():
        token = next(tokens)
        if token == "#": return None
        node = Node(int(token), [])
        child = build()
        while child:
            node.children.append(child)
            child = build()
        return node
    return build()`,
      steps: [
        {
          title: "Preorder, plus an end marker",
          body:
            "The tree is written depth-first: a node's value first, then each child's subtree, then a `#` to say “this node has no more children”. The marker is what makes the string parseable without any lengths or counts.\n\nThe example tree in level order is `1 → [3, 2, 4]`, `3 → [5, 6]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: ["1", "null", "3", "2", "4", "null", "5", "6"],
              caption: "null separates one parent's children from the next",
            },
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1"],
              states: { 0: "active" },
              caption: "1 is not None, so its value is written",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1)", args: "children = 3", state: "active" }],
            },
          ],
        },
        {
          title: "1 has 3 children → dfs(3) first",
          body:
            "Before recursing, count the children: `len(1.children) = 3`. The loop visits them left to right, so `dfs(3)` is pushed first - depth-first means 3's whole subtree is finished before 2 is touched.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1"],
              states: { 0: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "children", value: "3", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "children = ?", state: "active" },
                { name: "dfs(1)", args: "child 1 of 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 has 2 children → dfs(5)",
          body:
            "`3` is written, then its 2 children are queued: `5` and `6`. Again the first child is explored completely first.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "3"],
              states: { 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "children = ?", state: "active" },
                { name: "dfs(3)", args: "child 1 of 2", state: "waiting" },
                { name: "dfs(1)", args: "child 1 of 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 and 6 are leaves → 5 # 6 #",
          body:
            "For `5`, `len(children) = 0`, so the loop body runs zero times and the only thing emitted is the marker: `5 #`. The same happens to `6`: `6 #`.\n\nReading `5 # 6 #`, a decoder sees two nodes with empty child lists.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "3", "5", "#", "6", "#"],
              states: { 2: "visited", 3: "found", 4: "visited", 5: "found" },
              caption: "# closes the child list of the node just written",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", args: "children = 0", state: "returning" },
                { name: "dfs(3)", args: "child 2 of 2", state: "waiting" },
                { name: "dfs(1)", args: "child 1 of 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 closes itself with #",
          body:
            "The loop in `3` is done, so its own marker is appended. The tail `5 # 6 # #` now reads unambiguously: 5 has no children, 6 has no children, and 3 is finished.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "3", "5", "#", "6", "#", "#"],
              states: { 6: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "returns", state: "returning" },
                { name: "dfs(1)", args: "child 1 of 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 and 4 are leaves → 2 # 4 #",
          body:
            "The other two children of `1` are leaves: `2` emits `2 #` and `4` emits `4 #`. After that, `1`'s loop is finished too.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "3", "5", "#", "6", "#", "#", "2", "#", "4", "#"],
              states: { 7: "visited", 8: "found", 9: "visited", 10: "found" },
            },
          ],
        },
        {
          title: "Root marker → join with spaces",
          body:
            "Finally `1` appends its own `#` and `serialize` joins every token with a space. The result is self-delimiting: each node is followed by exactly its children and then one `#`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "3", "5", "#", "6", "#", "#", "2", "#", "4", "#", "#"],
              states: { 11: "found" },
            },
            {
              kind: "answer",
              label: "serialize",
              value: "1 3 5 # 6 # # 2 # 4 # #",
              sub: "one string, no ambiguity",
            },
          ],
        },
        {
          title: "Deserialize: build() reads 1",
          body:
            "Now reverse it. `build()` takes the next token - `1` - creates `Node(1, [])`, and immediately calls `build()` again for a first child. The `#` logic will tell it when there are no more.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["1", "3", "5", "#", "6", "#", "#", "2", "#", "4", "#", "#"],
              states: { 0: "active" },
              pointers: [{ name: "next", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build()", args: "read 1 → child?", state: "active" }],
            },
          ],
        },
        {
          title: "First child: build() reads 3",
          body:
            "The next token is `3`: another node is created and the calls nest. `build()` for 1 is waiting until its first child returns.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["1", "3", "5", "#", "6", "#", "#", "2", "#", "4", "#", "#"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "next", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build()", args: "read 3 → child?", state: "active" },
                { name: "build()", args: "node 1 waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 reads # → empty child list",
          body:
            "`5` is created, then the next token is `#`. The recursive call returns `None`, and `while child:` sees a falsy value and stops - so `5` has no children and returns.\n\nThat is exactly what the marker means: an immediate `#` is an empty list.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["1", "3", "5", "#", "6", "#", "#", "2", "#", "4", "#", "#"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "next", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "token", value: "#", state: "active" },
                { name: "returns", value: "None", state: "muted" },
                { name: "5.children", value: "[]" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build()", args: "5 → no children", state: "returning" },
                { name: "build()", args: "node 3 waiting", state: "waiting" },
                { name: "build()", args: "node 1 waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "6 reads # too → 3 gets [5, 6]",
          body:
            "Back in `3`: it appended `5`, then read `6` and created it. The token after `6` is `#` → `None`, so `6` is a leaf and gets appended. One more `build()` reads the second `#` → `None`, so `3` stops and returns with `[5, 6]`.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["1", "3", "5", "#", "6", "#", "#", "2", "#", "4", "#", "#"],
              states: { 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "compare" },
              pointers: [{ name: "next", index: 6 }],
            },
            {
              kind: "hash",
              label: "children of 3",
              entries: [
                { key: "5", value: "leaf", state: "found" },
                { key: "6", value: "leaf", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build()", args: "3 → [5, 6]", state: "returning" },
                { name: "build()", args: "node 1 waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 gets [3, 2, 4] → done",
          body:
            "The remaining tokens `2 # 4 #` give `1` two more leaf children, and the final `#` closes the root. The rebuilt tree is exactly the input: `1 → 3 → 5, 6` and `1 → 2, 4`.",
          pseudoLine: 20,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "rebuilt tree",
              entries: [
                { key: "1", value: "children 3, 2, 4", state: "active" },
                { key: "3", value: "children 5, 6", state: "found" },
                { key: "2", value: "leaf", state: "found" },
                { key: "4", value: "leaf", state: "found" },
                { key: "5", value: "leaf", state: "found" },
                { key: "6", value: "leaf", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "deserialize",
              value: "same tree: [1,null,3,2,4,null,5,6]",
              sub: "O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
    {
      id: "level-order-markers",
      name: "Level order with #",
      tagline: "The format LeetCode itself uses for N-ary input: each node, then its children, then a separator.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def serialize(root):",
        "    if root is None: return \"\"",
        "    out = [str(root.val), \"#\"]; q = deque([root])",
        "    while q:",
        "        node = q.popleft()",
        "        for child in node.children:",
        "            out.append(str(child.val)); q.append(child)",
        "        out.append(\"#\")",
        "    return \",\".join(out)",
        "def deserialize(data):",
        "    if not data: return None",
        "    tokens = data.split(\",\")",
        "    root = Node(int(tokens[0]), [])",
        "    q = deque([root]); i = 2",
        "    while q:",
        "        parent = q.popleft()",
        "        while tokens[i] != \"#\":",
        "            child = Node(int(tokens[i]), [])",
        "            parent.children.append(child); q.append(child)",
        "            i += 1",
        "        i += 1",
        "    return root",
      ],
      code: `from collections import deque
def serialize(root):
    if not root: return ""
    out, q = [str(root.val), "#"], deque([root])
    while q:
        node = q.popleft()
        for child in node.children:
            out.append(str(child.val))
            q.append(child)
        out.append("#")
    return ",".join(out)

def deserialize(data):
    if not data: return None
    tokens = data.split(",")
    root = Node(int(tokens[0]), [])
    q, i = deque([root]), 2
    while q:
        parent = q.popleft()
        while tokens[i] != "#":
            child = Node(int(tokens[i]), [])
            parent.children.append(child)
            q.append(child)
            i += 1
        i += 1
    return root`,
      steps: [
        {
          title: "Root 1, then #",
          body:
            "This is the format LeetCode uses for N-ary input: write a node, then its children, then `#` to mark the end of that child list. The queue decides which node's children are written next.\n\nStart with `out = [1, #]` and `q = [1]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "#"],
              states: { 1: "active" },
            },
            { kind: "list", label: "q", nodes: [1], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop 1: append 3, 2, 4",
          body:
            "`1` has 3 children, so all three values are appended in order and enqueued. Then the separator closes the group: `1 # 3 2 4 #`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "#", "3", "2", "4", "#"],
              states: { 2: "active", 3: "active", 4: "active", 5: "active" },
            },
            { kind: "list", label: "q", nodes: [3, 2, 4], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop 3: append 5, 6",
          body:
            "Next in the queue is `3`, with 2 children: append `5` and `6`, enqueue both, then `#`. The queue now holds `[2, 4, 5, 6]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "#", "3", "2", "4", "#", "5", "6", "#"],
              states: { 6: "active", 7: "active", 8: "active" },
            },
            { kind: "list", label: "q", nodes: [2, 4, 5, 6], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "The four leaves close with #",
          body:
            "`2`, `4`, `5`, `6` have no children, so each pop appends only a separator. When the queue empties, the string is complete: `1,#,3,2,4,#,5,6,#,#,#,#,#`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "#", "3", "2", "4", "#", "5", "6", "#", "#", "#", "#", "#"],
              states: { 9: "active", 10: "active", 11: "active", 12: "active" },
            },
            { kind: "list", label: "q", nodes: [] },
            {
              kind: "answer",
              label: "serialize",
              value: "1,#,3,2,4,#,5,6,#,#,#,#,#",
            },
          ],
        },
        {
          title: "Deserialize: root = 1, i = 2",
          body:
            "Parsing mirrors the walk. `tokens[0] = 1` becomes the root and joins the parent queue; index `i = 2` skips past the root's own separator, ready to read its children.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["1", "#", "3", "2", "4", "#", "5", "6", "#", "#", "#", "#", "#"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "list", label: "q (parents)", nodes: [1], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Parent 1: attach 3, 2, 4",
          body:
            "Pop `1` and read tokens while they are not `#`: `3`, `2`, `4` become children and join the queue. The `#` at index 5 ends the group, then `i` moves past it.",
          pseudoLine: 19,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["1", "#", "3", "2", "4", "#", "5", "6", "#", "#", "#", "#", "#"],
              states: { 2: "found", 3: "found", 4: "found", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "list", label: "q (parents)", nodes: [3, 2, 4], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Parent 3: attach 5, 6",
          body:
            "Pop `3` and read `5`, `6` until the `#` at index 8. The two leaves join the queue - their own groups are just a `#` each.",
          pseudoLine: 19,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["1", "#", "3", "2", "4", "#", "5", "6", "#", "#", "#", "#", "#"],
              states: { 6: "found", 7: "found", 8: "compare" },
              pointers: [{ name: "i", index: 8 }],
            },
            { kind: "list", label: "q (parents)", nodes: [2, 4, 5, 6], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "2, 4, 5, 6 each see # → no children",
          body:
            "Every remaining parent finds `#` immediately, so none of them gets a child. After the last separator the queue is empty and the tree is fully rebuilt.",
          pseudoLine: 21,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["1", "#", "3", "2", "4", "#", "5", "6", "#", "#", "#", "#", "#"],
              states: { 9: "visited", 10: "visited", 11: "visited", 12: "visited" },
              caption: "i = 13 - every token consumed",
            },
            { kind: "list", label: "q (parents)", nodes: [] },
            {
              kind: "answer",
              label: "deserialize",
              value: "same tree: [1,null,3,2,4,null,5,6]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "preorder-counts",
      name: "Preorder with child counts",
      tagline: "Store each node's child count next to its value - no markers needed, the count says when to stop.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node):",
        "    if node is None: return",
        "    out.append(str(node.val))",
        "    out.append(str(len(node.children)))    # how many children follow",
        "    for child in node.children:",
        "        dfs(child)",
        "def serialize(root):",
        "    out = []; dfs(root); return \" \".join(out)",
        "def build():",
        "    node = Node(int(next(tokens)), [])",
        "    for _ in range(int(next(tokens))):     # read the count...",
        "        node.children.append(build())     # ...then that many children",
        "    return node",
        "def deserialize(data):",
        "    if not data: return None",
        "    tokens = iter(data.split())",
        "    return build()",
      ],
      code: `def serialize(root):
    out = []
    def dfs(node):
        if not node: return
        out.append(str(node.val))
        out.append(str(len(node.children)))
        for child in node.children:
            dfs(child)
    dfs(root)
    return " ".join(out)

def deserialize(data):
    if not data: return None
    tokens = iter(data.split())
    def build():
        node = Node(int(next(tokens)), [])
        for _ in range(int(next(tokens))):
            node.children.append(build())
        return node
    return build()`,
      steps: [
        {
          title: "1 has 3 children → 1 3",
          body:
            "Instead of a marker, write the number of children right after the value: `1 3`. A decoder that reads `1` then `3` knows exactly three child subtrees follow - no separator can be mistaken for data.\n\n`dfs(1)` writes both numbers.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "3"],
              states: { 0: "visited", 1: "active" },
              caption: "value, then child count",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1)", args: "children = 3", state: "active" }],
            },
          ],
        },
        {
          title: "3 has 2 children → 3 2",
          body:
            "The first child subtree is `3`. Its header is `3 2`: value 3, two children. Preorder keeps going deeper before it returns to `1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "3", "3", "2"],
              states: { 2: "visited", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "children = 2", state: "active" },
                { name: "dfs(1)", args: "child 1 of 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 is a leaf → 5 0",
          body:
            "`5` has 0 children, so it writes `5 0`. The zero is the leaf marker: a decoder reading it recurses no further.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "3", "3", "2", "5", "0"],
              states: { 4: "visited", 5: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "children = 0", state: "returning" },
                { name: "dfs(3)", args: "child 1 of 2", state: "waiting" },
                { name: "dfs(1)", args: "child 1 of 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "6 is a leaf → 6 0",
          body:
            "Second child of `3` is `6`, also a leaf: `6 0`. With both children written, `3`'s subtree is fully encoded as `3 2 5 0 6 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "3", "3", "2", "5", "0", "6", "0"],
              states: { 6: "visited", 7: "active" },
            },
          ],
        },
        {
          title: "2 and 4 → 2 0 4 0",
          body:
            "Back in `1`, the remaining children are leaves too: `2 0` and `4 0`. The complete encoding is `1 3 3 2 5 0 6 0 2 0 4 0` - 12 numbers for 6 nodes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "out (tokens)",
              values: ["1", "3", "3", "2", "5", "0", "6", "0", "2", "0", "4", "0"],
              states: { 8: "visited", 9: "active", 10: "visited", 11: "active" },
            },
            {
              kind: "answer",
              label: "serialize",
              value: "1 3 3 2 5 0 6 0 2 0 4 0",
            },
          ],
        },
        {
          title: "Deserialize: read 1, count 3",
          body:
            "`build()` reads a value, then a count, then calls itself exactly that many times. First: `1`, count `3` → three recursive builds, which will become children `3`, `2`, `4`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["1", "3", "3", "2", "5", "0", "6", "0", "2", "0", "4", "0"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "read", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build()", args: "node 1 wants 3 children", state: "active" }],
            },
          ],
        },
        {
          title: "build 3: count 2 → build 5, 6",
          body:
            "The first child build reads `3`, count `2`, and recurses twice. Those two calls will consume `5 0` and `6 0`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["1", "3", "3", "2", "5", "0", "6", "0", "2", "0", "4", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "read", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build()", args: "node 3 wants 2 children", state: "active" },
                { name: "build()", args: "node 1 waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5: count 0 → loop runs zero times",
          body:
            "`build()` reads `5`, then `0`. `range(0)` is empty, so the for loop never runs: `5` returns with no children. The count replaced the marker entirely.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["1", "3", "3", "2", "5", "0", "6", "0", "2", "0", "4", "0"],
              states: { 4: "visited", 5: "compare" },
              pointers: [{ name: "read", index: 5 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build()", args: "node 5 → no children", state: "returning" },
                { name: "build()", args: "node 3 waiting", state: "waiting" },
                { name: "build()", args: "node 1 waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "6, 2, 4 finish → same tree",
          body:
            "`6 0` gives `3` its second child, so `3` returns `[5, 6]`. Then `2 0` and `4 0` complete the root's list. Every token is read exactly once, and each count told the parser when to stop.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "rebuilt tree",
              entries: [
                { key: "1", value: "children 3, 2, 4", state: "active" },
                { key: "3", value: "children 5, 6", state: "found" },
                { key: "2", value: "leaf", state: "found" },
                { key: "4", value: "leaf", state: "found" },
                { key: "5", value: "leaf", state: "found" },
                { key: "6", value: "leaf", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "deserialize",
              value: "same tree: [1,null,3,2,4,null,5,6]",
              sub: "O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
  ],
};
