import type { Lesson } from "../../lib/types";

export const insertIntoBST: Lesson = {
  question: 701,
  statement:
    "You are given the `root` of a binary search tree and a value `val` that is not already in the tree. Insert `val` and return the root of the resulting BST. Any valid BST containing every original value plus `val` is accepted.",
  example: {
    input: "root = [4,2,7,1,3], val = 5",
    output: "[4,2,7,1,3,5]",
    explanation: "5 > 4 turns right, 5 < 7 turns left, and 7's left child is empty - so 5 becomes a leaf there.",
  },
  tags: ["Tree", "Binary Search Tree", "Binary Tree", "Depth-First Search"],
  approaches: [
    {
      id: "recursive",
      name: "Recursive insert",
      tagline: "Compare at each node and recurse into one subtree; an empty child is the base case that creates the node.",
      time: "O(h)",
      space: "O(h)",
      pseudocode: [
        "insert(root, val):",
        "    if root is None:",
        "        return TreeNode(val)",
        "    if val < root.val:",
        "        root.left = insert(root.left, val)",
        "    else:",
        "        root.right = insert(root.right, val)",
        "    return root",
      ],
      code: `def insert_into_bst(root, val):
    if root is None:
        return TreeNode(val)
    if val < root.val:
        root.left = insert_into_bst(root.left, val)
    else:
        root.right = insert_into_bst(root.right, val)
    return root`,
      steps: [
        {
          title: "BST rule: left < node < right",
          body:
            "A binary search tree keeps every value in a node's left subtree smaller than the node, and every value in its right subtree larger. Inserting `val = 5` is therefore a search for the one empty slot where that rule still holds.\n\nThe tree in level order is `4 · 2 7 · 1 3`: 4 is the root, 2 and 7 its children, and 1 and 3 are the children of 2. The recursive code asks the same question at every node.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              caption: "4 is the root · children 2 and 7 · 1 and 3 sit under 2",
            },
            { kind: "vars", items: [{ name: "val to insert", value: "5" }] },
          ],
        },
        {
          title: "At 4: is 5 < 4?",
          body:
            "Compare at the root: `5 < 4` is false. 5 is larger than 4, so it can never live in 4's left subtree - every value there is below 4. The only possible home is on the right.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L", state: "muted" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "muted" },
                { label: "3", parent: 1, side: "R", state: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "val vs node 4",
              left: "5",
              op: "<",
              right: "4",
              result: "False",
              verdictText: "5 > 4 → go right",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "insert(4, 5)", args: "root = 4", state: "active" }] },
          ],
        },
        {
          title: "Recurse right: insert(7, 5)",
          body:
            "The `else` branch calls the same function on the right child: `root.right = insert(root.right, val)` becomes `insert(7, 5)`. The current frame cannot finish - it must wait for the child's result.\n\nThe stack now holds two frames, the newest on top.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R", state: "active" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              pointers: [{ name: "root", node: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "insert(7, 5)", args: "root = 7", state: "active" },
                { name: "insert(4, 5)", args: "waiting on root.right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 7: is 5 < 7?",
          body:
            "At node 7 the comparison flips: `5 < 7` is true. 5 is smaller than 7, so it belongs somewhere in 7's left subtree - the right subtree is reserved for values above 7.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R", state: "active" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              pointers: [{ name: "root", node: 2 }],
              caption: "5 < 7 → go left · 7's right side is discarded",
            },
            {
              kind: "calc",
              label: "val vs node 7",
              left: "5",
              op: "<",
              right: "7",
              result: "True",
              verdictText: "5 < 7 → go left",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "insert(7, 5)", args: "root = 7", state: "active" },
                { name: "insert(4, 5)", args: "waiting on root.right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Recurse left: insert(None, 5)",
          body:
            "`insert(root.left, val)` is called with `root.left = None`. Three frames are stacked now, each paused at its own line, each waiting for the one below.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R", state: "visited", tag: "left = ∅" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "insert(None, 5)", args: "root = None", state: "active" },
                { name: "insert(7, 5)", args: "waiting on root.left", state: "waiting" },
                { name: "insert(4, 5)", args: "waiting on root.right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Empty slot → create node 5",
          body:
            "Inside the new frame `root is None` (line 2) is true, so line 3 runs: create `TreeNode(5)` and return it. This base case is the only place a node is ever created - every insert ends here.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L", state: "active" },
              ],
              caption: "the empty left slot of 7 becomes 5",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "insert(None, 5)", args: "returns TreeNode(5)", state: "returning" },
                { name: "insert(7, 5)", args: "waiting on root.left", state: "waiting" },
                { name: "insert(4, 5)", args: "waiting on root.right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 7.left = 5",
          body:
            "The returned node flows back into the waiting frame: `root.left = insert(...)` assigns 5 as 7's left child. Node 7 has nothing else to do, so it returns itself upward.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R", state: "visited" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "insert(7, 5)", args: "7.left = 5 · returns 7", state: "returning" },
                { name: "insert(4, 5)", args: "waiting on root.right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: return the root 4",
          body:
            "The top frame receives 7 back and stores it in `root.right` - where 7 already was, so the tree is unchanged. Finally `return root` hands back 4.\n\nEach node on the path is visited once: O(h) time, and one frame per level: O(h) space.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "insert(4, 5)", args: "returns root 4", state: "done" }],
            },
            { kind: "answer", label: "return", value: "4", sub: "root of [4,2,7,1,3,5]" },
          ],
        },
      ],
    },
    {
      id: "iterative",
      name: "Iterative walk",
      tagline: "Walk down with two pointers - curr and parent - then attach the new node to the parent.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "curr, parent = root, None",
        "while curr:",
        "    parent = curr",
        "    if val < curr.val:",
        "        curr = curr.left",
        "    else:",
        "        curr = curr.right",
        "if parent is None:",
        "    return TreeNode(val)",
        "if val < parent.val:",
        "    parent.left = TreeNode(val)",
        "else:",
        "    parent.right = TreeNode(val)",
        "return root",
      ],
      code: `def insert_into_bst(root, val):
    curr, parent = root, None
    while curr:
        parent = curr
        if val < curr.val:
            curr = curr.left
        else:
            curr = curr.right
    if parent is None:
        return TreeNode(val)
    if val < parent.val:
        parent.left = TreeNode(val)
    else:
        parent.right = TreeNode(val)
    return root`,
      steps: [
        {
          title: "Walk down with curr and parent",
          body:
            "Same descent, but with a loop instead of calls: `curr` visits nodes like a search, and `parent` trails one step behind. When `curr` falls off the tree (`None`), `parent` is the node whose child slot is empty.\n\nStart with `curr = 4` and `parent = None`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              pointers: [{ name: "curr", node: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "4" },
                { name: "parent", value: "None" },
                { name: "val", value: "5" },
              ],
            },
          ],
        },
        {
          title: "At 4: compare 5 with 4",
          body:
            "First the loop copies `curr` into `parent` (line 4), then it compares: `5 < 4` is false. 5 is larger, so the walk must go right - the comparison is the whole step, the move comes next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              pointers: [{ name: "curr", node: 0 }],
            },
            {
              kind: "calc",
              label: "val vs curr.val",
              left: "5",
              op: "<",
              right: "4",
              result: "False",
              verdictText: "5 > 4 → go right",
            },
            {
              kind: "vars",
              items: [
                { name: "parent", value: "4", state: "new" },
                { name: "curr", value: "4" },
              ],
            },
          ],
        },
        {
          title: "5 > 4 → descend to 7",
          body:
            "The `else` branch runs `curr = curr.right`, so `curr` becomes 7 while `parent` stays at 4. One level down, no stack used.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R", state: "active" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              pointers: [{ name: "curr", node: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "parent", value: "4" },
                { name: "curr", value: "7", state: "active" },
              ],
            },
          ],
        },
        {
          title: "At 7: compare 5 with 7",
          body:
            "Iteration two: `parent` becomes 7 first, then the comparison `5 < 7` is true. 5 is smaller, so the next move is to the left child.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R", state: "active" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              pointers: [{ name: "curr", node: 2 }],
            },
            {
              kind: "calc",
              label: "val vs curr.val",
              left: "5",
              op: "<",
              right: "7",
              result: "True",
              verdictText: "5 < 7 → go left",
            },
            {
              kind: "vars",
              items: [
                { name: "parent", value: "7", state: "new" },
                { name: "curr", value: "7" },
              ],
            },
          ],
        },
        {
          title: "5 < 7 → descend left into None",
          body:
            "`curr = curr.left` - and 7 has no left child, so `curr` becomes `None` while `parent` remains 7. The walk stepped off the tree exactly where the new node belongs.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R", state: "visited", tag: "left = ∅" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "parent", value: "7" },
                { name: "curr", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "curr is None → exit the loop",
          body:
            "The `while curr:` condition is false now, so the loop ends. `parent = 7` is the last node on the search path - the future parent of 5.\n\nIf the tree had been empty, `parent` would still be `None`, which is why the code handles that case separately.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R", state: "active" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "while curr", value: "None → False" },
                { name: "parent", value: "7" },
              ],
            },
          ],
        },
        {
          title: "5 < 7 → attach as left child",
          body:
            "Now compare against the parent: `5 < parent.val` means `5 < 7`, true, so `parent.left = TreeNode(5)`. The empty left slot of 7 is filled.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R", state: "visited" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "val vs parent.val",
              left: "5",
              op: "<",
              right: "7",
              result: "True",
              verdictText: "attach as parent.left",
            },
            { kind: "vars", items: [{ name: "parent.left", value: "TreeNode(5)", state: "found" }] },
          ],
        },
        {
          title: "Return the root 4",
          body:
            "`return root` gives back the original root - the tree was changed in place through its links. O(h) time and O(1) extra space, since no call stack is used.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(h) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
