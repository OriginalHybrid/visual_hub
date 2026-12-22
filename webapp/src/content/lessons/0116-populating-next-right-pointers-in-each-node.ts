import type { Lesson } from "../../lib/types";

export const populateNextRightPointers: Lesson = {
  question: 116,
  statement:
    "You are given a perfect binary tree - every parent has two children and all leaves sit on the same level. Populate each `next` pointer so it points to the node immediately to its right on the same level, or `NULL` if there is none. Initially every `next` pointer is `NULL`.",
  example: {
    input: "root = [1,2,3,4,5,6,7]",
    output: "[1,#,2,3,#,4,5,6,7,#]",
    explanation: "Level by level: 1 | 2 3 | 4 5 6 7, with # marking the end of each level.",
  },
  tags: ["Tree", "Breadth-First Search", "Binary Tree", "Linked List"],
  approaches: [
    {
      id: "bfs-queue",
      name: "BFS with a queue",
      tagline: "Walk the tree level by level; when a node is popped, link it to the node now at the front of the queue.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "queue = deque([root])",
        "while queue:",
        "    size = len(queue)          # nodes on this level",
        "    for i in range(size):",
        "        node = queue.popleft()",
        "        if i < size - 1:",
        "            node.next = queue[0]   # next node on the same level",
        "        if node.left:",
        "            queue.append(node.left)",
        "            queue.append(node.right)",
      ],
      code: `from collections import deque

def connect(root):
    if not root:
        return root
    queue = deque([root])
    while queue:
        size = len(queue)
        for i in range(size):
            node = queue.popleft()
            if i < size - 1:
                node.next = queue[0]
            if node.left:
                queue.append(node.left)
                queue.append(node.right)
    return root`,
      steps: [
        {
          title: "Queue holds the root",
          body:
            "Breadth-first search visits the tree level by level - exactly the order the `next` pointers need. The queue starts with just the root.\n\nEverything queued before the level loop starts belongs to the current level.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 1 · 2 3 · 4 5 6 7",
            },
            { kind: "hash", label: "queue (front → back)", entries: [{ key: "q[0]", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Pop 1 - it is alone",
          body:
            "`popleft()` removes 1, leaving the queue empty for a moment. `size` was 1 and `i = 0`, so the level had exactly one node.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "queue before pop", entries: [{ key: "q[0]", value: "1", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "i", value: "0" },
                { name: "size", value: "1" },
              ],
            },
          ],
        },
        {
          title: "0 < 0 is false → no next",
          body:
            "A link is only made when another node of this level is still queued: `i < size - 1`. Here `0 < 0` is False, so `1.next` stays `NULL`.\n\nThe root is the whole level - there is nothing to its right.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "i < size − 1", left: "0", op: "<", right: "0", result: "False", verdictText: "no node to the right" },
            { kind: "hash", label: "next pointers", entries: [{ key: "1", value: "NULL", state: "muted" }] },
          ],
        },
        {
          title: "Enqueue 2 and 3",
          body:
            "Both children of 1 go to the back of the queue: first 2 (left), then 3 (right).\n\nThe queue now holds the complete next level, in left-to-right order.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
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
          title: "Pop 2 - 3 is at the front",
          body:
            "The level loop runs twice because `size = 2`. First pop is 2 with `i = 0`; after the pop, the front of the queue is 3.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "queue after pop", entries: [{ key: "q[0]", value: "3", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "i", value: "0" },
                { name: "size", value: "2" },
              ],
            },
          ],
        },
        {
          title: "0 < 1 is true → a next exists",
          body:
            "Compare `i` with `size - 1`: `0 < 1` is True, so there IS a node to the right. The front of the queue, 3, is exactly that node.\n\nOnly peeked, not popped - 3 still gets its own turn.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "i < size − 1", left: "0", op: "<", right: "1", result: "True", verdict: "match", verdictText: "connect to the front" },
            { kind: "hash", label: "queue", entries: [{ key: "q[0]", value: "3", state: "found" }] },
          ],
        },
        {
          title: "2.next = 3",
          body:
            "The assignment runs: `2.next = queue[0] = 3`. The mint arc above the tree draws the new link across the level.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "the new next link: 2 → 3",
            },
            { kind: "hash", label: "next pointers", entries: [{ key: "2", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Enqueue 4 and 5",
          body:
            "Children of 2 join the back: 4 then 5. The queue is `[3, 4, 5]` - 3 still waits at the front of the current level while the next level lines up behind it.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L", state: "compare" },
                { label: "5", parent: 1, side: "R", state: "compare" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "3", state: "active" },
                { key: "q[1]", value: "4", state: "new" },
                { key: "q[2]", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 - last of the level",
          body:
            "Pop 3: now `i = 1` and `size = 2`. The queue starts with its children, `[4, 5]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L", state: "compare" },
                { label: "5", parent: 1, side: "R", state: "compare" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue after pop",
              entries: [
                { key: "q[0]", value: "4" },
                { key: "q[1]", value: "5" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "i", value: "1" },
                { name: "size", value: "2" },
              ],
            },
          ],
        },
        {
          title: "1 < 1 is false → 3.next stays NULL",
          body:
            "3 is the rightmost node of its level, so nothing is to its right. `i < size - 1` gives `1 < 1` = False and the assignment is skipped.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "i < size − 1", left: "1", op: "<", right: "1", result: "False", verdictText: "end of the level" },
            {
              kind: "hash",
              label: "next pointers",
              entries: [
                { key: "2", value: "3" },
                { key: "3", value: "NULL", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Enqueue 6 and 7",
          body:
            "Children of 3: 6 and 7. The queue is `[4, 5, 6, 7]` - exactly the last level, left to right.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "4" },
                { key: "q[1]", value: "5" },
                { key: "q[2]", value: "6", state: "new" },
                { key: "q[3]", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Last level: 4→5→6→7, then done",
          body:
            "The same pop-and-link repeats: pop 4, front is 5 → `4.next = 5`; pop 5, front is 6 → `5.next = 6`; pop 6, front is 7 → `6.next = 7`; pop 7 - last, so no link. Leaves enqueue nothing, the queue drains, and the loop ends.\n\nEvery node was popped once: O(n) time, O(n) space for the queue.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "next pointers at the end",
              entries: [
                { key: "2", value: "3" },
                { key: "3", value: "NULL" },
                { key: "4", value: "5" },
                { key: "5", value: "6" },
                { key: "6", value: "7" },
                { key: "7", value: "NULL" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,#,2,3,#,4,5,6,7,#]",
              sub: "each level is now a linked list · O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "recursive",
      name: "Recursive",
      tagline: "Connect a node's children, then trust recursion for the subtrees - the parent's next pointer is already correct when a child runs.",
      time: "O(n)",
      space: "O(log n)",
      pseudocode: [
        "def connect(node):",
        "    if node is None: return",
        "    if node.left: node.left.next = node.right",
        "    if node.right and node.next: node.right.next = node.next.left",
        "    connect(node.left)",
        "    connect(node.right)",
        "    return node",
      ],
      code: `def connect(root):
    if root is None:
        return
    if root.left:
        root.left.next = root.right
    if root.right and root.next:
        root.right.next = root.next.left
    connect(root.left)
    connect(root.right)
    return root`,
      steps: [
        {
          title: "connect(1) is called",
          body:
            "The recursive idea: handle the current node, then let the children repeat the same recipe. The call stack starts with one frame.\n\nBecause the parent runs first, every node sees its own `next` already filled when it is reached.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 1 · 2 3 · 4 5 6 7",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "connect(1)", args: "node = 1", state: "active" }] },
          ],
        },
        {
          title: "1 has children → 2.next = 3",
          body:
            "`1.left` exists, so the two children are linked directly: `2.next = 3`. They are neighbours on level 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "the new next link: 2 → 3",
            },
            { kind: "hash", label: "next pointers", entries: [{ key: "2", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Check 3: 1.next is None",
          body:
            "The second link only exists when the current node has a neighbour: `root.right and root.next`. Here `root.right` is 3 but `root.next` is `None`, so the condition is False and `3.next` stays `NULL`.\n\nThat is the cross-subtree link - it needs a parent with a sibling.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "root.right and root.next", left: "True", op: "and", right: "False", result: "False", verdictText: "skip the cross-link" },
            {
              kind: "hash",
              label: "next pointers",
              entries: [
                { key: "2", value: "3" },
                { key: "3", value: "NULL", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Recurse left: connect(2)",
          body:
            "Line 5 dives into the left subtree. The parent frame parks on the stack, waiting for the call to return.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "connect(2)", args: "node = 2", state: "active" },
                { name: "connect(1)", args: "node = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2's children: 4.next = 5",
          body:
            "Inside `connect(2)`: `2.left` is 4, so `4.next = 5`. Same rule as before, one level lower.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "the new next link: 4 → 5",
            },
            {
              kind: "hash",
              label: "next pointers",
              entries: [
                { key: "2", value: "3" },
                { key: "4", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2.next = 3 → 5 needs 3.left",
          body:
            "Now the interesting check. `2.right` is 5 and `2.next` is 3, so the condition is True. The node that must follow 5 is the **leftmost child of 3** - and 3's left child is 6.\n\nCompute the target before writing the link.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "the cross-link target: 3.left = 6, so 5.next must be 6",
            },
            { kind: "calc", label: "root.right and root.next", left: "True", op: "and", right: "True", result: "True", verdict: "match", verdictText: "cross-link" },
            {
              kind: "vars",
              items: [
                { name: "root.next", value: "3" },
                { name: "root.next.left", value: "6" },
              ],
            },
          ],
        },
        {
          title: "5.next = 6",
          body:
            "The assignment executes: `5.next = root.next.left = 6`. The connector now jumps across the gap between the two subtrees of 2 - the link a plain level-order scan would also produce, but here no queue was needed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "the cross-link is written: 5 → 6",
            },
            {
              kind: "hash",
              label: "next pointers",
              entries: [
                { key: "2", value: "3" },
                { key: "4", value: "5" },
                { key: "5", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Recurse: connect(4) - a leaf",
          body:
            "`connect(2)` now calls `connect(4)`. A leaf has no left child and no right child, so both `if` blocks are skipped and it recurses on `None`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "connect(4)", args: "leaf", state: "active" },
                { name: "connect(2)", state: "waiting" },
                { name: "connect(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "connect(None) returns at the guard",
          body:
            "Both children of 4 are `None`, so `connect(None)` hits `if root is None: return` immediately and the frame pops. `connect(5)` is the same story, and then `connect(2)` finishes.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "connect(None)", args: "returns", state: "returning" },
                { name: "connect(4)", state: "active" },
                { name: "connect(2)", state: "waiting" },
                { name: "connect(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back up: connect(3) → 6.next = 7",
          body:
            "After the left subtree, `connect(1)` runs `connect(3)`. Its children are 6 and 7, so `6.next = 7`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "active" },
                { label: "7", parent: 2, side: "R", state: "active" },
              ],
              caption: "the new next link: 6 → 7",
            },
            {
              kind: "hash",
              label: "next pointers",
              entries: [
                { key: "2", value: "3" },
                { key: "4", value: "5" },
                { key: "5", value: "6" },
                { key: "6", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3.next is None → 7 stays NULL",
          body:
            "For node 3 the right child 7 exists, but `3.next` is `None` - there is no parent sibling to borrow from. The condition fails and 7 ends the last level.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "root.right and root.next", left: "True", op: "and", right: "False", result: "False", verdictText: "skip the cross-link" },
            {
              kind: "hash",
              label: "next pointers",
              entries: [
                { key: "6", value: "7" },
                { key: "7", value: "NULL", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Every level is a chain",
          body:
            "Each node ran once and made at most two constant-time writes: O(n) time. The only extra space is the recursion depth - the tree height, O(log n) for a perfect tree.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "next pointers at the end",
              entries: [
                { key: "2", value: "3" },
                { key: "3", value: "NULL" },
                { key: "4", value: "5" },
                { key: "5", value: "6" },
                { key: "6", value: "7" },
                { key: "7", value: "NULL" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,#,2,3,#,4,5,6,7,#]",
              sub: "O(n) time · O(log n) stack space",
            },
          ],
        },
      ],
    },
    {
      id: "constant-space",
      name: "O(1) space with next pointers",
      tagline: "Treat each level as a linked list: walk it with next and wire up the level below, then drop down via left.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "head = root",
        "while head:",
        "    cur = head",
        "    while cur and cur.left:",
        "        cur.left.next = cur.right",
        "        if cur.next: cur.right.next = cur.next.left",
        "        cur = cur.next",
        "    head = head.left",
      ],
      code: `def connect(root):
    head = root
    while head:
        cur = head
        while cur and cur.left:
            cur.left.next = cur.right
            if cur.next:
                cur.right.next = cur.next.left
            cur = cur.next
        head = head.left
    return root`,
      steps: [
        {
          title: "head = 1",
          body:
            "The queue is the only O(n) part of BFS - and it can be replaced. Once a level is connected, its `next` pointers form a linked list, so the level below can be processed by walking that list.\n\n`head` is the first node of the level we are working on.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 1 · 2 3 · 4 5 6 7",
            },
            { kind: "vars", items: [{ name: "head", value: "1" }] },
          ],
        },
        {
          title: "cur = 1 has children → enter",
          body:
            "`cur` walks the current level. The inner loop runs while `cur` exists and still has a left child - for a perfect tree, `cur.left` is enough to know `cur.right` exists too.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "1" },
                { name: "cur.left", value: "2" },
                { name: "cur.right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "2.next = 3",
          body:
            "First link: the two children of 1 are neighbours, so `cur.left.next = cur.right`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "the first next link: 2 → 3",
            },
            { kind: "hash", label: "next pointers", entries: [{ key: "2", value: "3", state: "new" }] },
          ],
        },
        {
          title: "1.next is None → skip",
          body:
            "The second link crosses to the next parent: `cur.right.next = cur.next.left`. But `cur.next` is `None` for the root, so there is nothing to cross to.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "cur.next?", left: "cur.next", op: "is", right: "None", result: "True", verdictText: "skip the cross-link" },
            { kind: "vars", items: [{ name: "cur", value: "1" }, { name: "cur.next", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "cur → None, drop to head = 2",
          body:
            "`cur = cur.next` makes `cur` `None`, ending the level. Then `head = head.left` moves one level down - the level we just finished connecting tells us where to go.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "level 0 is connected · head drops to 2",
            },
            { kind: "vars", items: [{ name: "cur", value: "None", state: "muted" }, { name: "head", value: "2", state: "active" }] },
          ],
        },
        {
          title: "cur = 2: 4.next = 5",
          body:
            "On level 1, `cur` starts at 2. Its children 4 and 5 are linked: `4.next = 5`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "the next link on level 1: 4 → 5",
            },
            {
              kind: "hash",
              label: "next pointers",
              entries: [
                { key: "2", value: "3" },
                { key: "4", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2.next = 3 exists",
          body:
            "This time `cur.next` is 3, so the cross-link condition is True. The node after 5 must be the first child of 3 - that is `3.left`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "the target is 3.left = 6, so 5.next must be 6",
            },
            { kind: "vars", items: [{ name: "cur", value: "2" }, { name: "cur.next", value: "3", state: "found" }, { name: "cur.next.left", value: "6" }] },
          ],
        },
        {
          title: "5.next = 6",
          body:
            "The cross-link is written: `5.next = cur.next.left = 6`. Along with `4.next = 5`, level 2 now runs `4 → 5 → 6 → 7` once 3's children are handled.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "the cross-link is written: 5 → 6",
            },
            {
              kind: "hash",
              label: "next pointers",
              entries: [
                { key: "2", value: "3" },
                { key: "4", value: "5" },
                { key: "5", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "cur = 3: 6.next = 7",
          body:
            "`cur = cur.next` moves to 3. Its children 6 and 7 are linked: `6.next = 7`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "active" },
                { label: "7", parent: 2, side: "R", state: "active" },
              ],
              caption: "the next link on the last level: 6 → 7",
            },
            {
              kind: "hash",
              label: "next pointers",
              entries: [
                { key: "4", value: "5" },
                { key: "5", value: "6" },
                { key: "6", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3.next is None → 7 ends the level",
          body:
            "`cur.next` is `None` for 3, so `7.next` stays `NULL`. `cur` advances to `None` and the level loop exits.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "cur.next?", left: "cur.next", op: "is", right: "None", result: "True", verdictText: "skip the cross-link" },
            {
              kind: "hash",
              label: "next pointers",
              entries: [
                { key: "6", value: "7" },
                { key: "7", value: "NULL", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "head = 4 has no children → done",
          body:
            "`head = head.left = 4`. The leaves of the last level have no children, so the inner condition fails immediately and `head` becomes `None`.\n\nEach node was touched a constant number of times and nothing was stored: O(n) time, O(1) extra space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R", state: "muted" },
                { label: "6", parent: 2, side: "L", state: "muted" },
                { label: "7", parent: 2, side: "R", state: "muted" },
              ],
              caption: "the last level: leaves have no children to link",
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,#,2,3,#,4,5,6,7,#]",
              sub: "O(n) time · O(1) space - the optimal approach",
            },
          ],
        },
      ],
    },
  ],
};
