import type { Lesson } from "../../lib/types";

export const populateNextRightPointersII: Lesson = {
  question: 117,
  statement:
    "Given the `root` of any binary tree - not necessarily perfect - populate each `next` pointer so it points to the next node on the same level, or `NULL` if it is the last node of its level. Initially every `next` pointer is `NULL`.",
  example: {
    input: "root = [1,2,3,4,5,null,7]",
    output: "[1,#,2,3,#,4,5,7,#]",
    explanation: "Level 1 is 2 → 3; level 2 is 4 → 5 → 7 - 7 follows 5 even though 3 has no left child.",
  },
  tags: ["Tree", "Breadth-First Search", "Binary Tree", "Linked List"],
  approaches: [
    {
      id: "bfs-queue",
      name: "BFS with a queue",
      tagline: "Level-order traversal with a queue; link each popped node to the node now at the front of the queue.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "queue = deque([root])",
        "while queue:",
        "    size = len(queue)          # nodes on this level",
        "    for i in range(size):",
        "        node = queue.popleft()",
        "        if i < size - 1:",
        "            node.next = queue[0]",
        "        if node.left: queue.append(node.left)",
        "        if node.right: queue.append(node.right)",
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
            if node.right:
                queue.append(node.right)
    return root`,
      steps: [
        {
          title: "Queue holds the root",
          body:
            "The tree is not perfect any more, but BFS still produces levels in left-to-right order - which is all `next` needs. The queue starts with the root.\n\nThe missing left child of 3 is simply absent - the tree keeps its irregular shape.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 1 · 2 3 · 4 5 7",
            },
            { kind: "hash", label: "queue (front → back)", entries: [{ key: "q[0]", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Pop 1 - it is alone",
          body:
            "`popleft()` removes 1 and the queue is empty for a moment. `size = 1` and `i = 0`, so level 0 has a single node.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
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
            "`i < size - 1` decides whether anything is still queued on this level: `0 < 0` is False, so `1.next` stays `NULL`.",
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
            "Children of 1 are queued left then right: 2, 3. The queue now holds all of level 1.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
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
            "Level 1 has `size = 2`. First pop: 2, with `i = 0`. After the pop the front of the queue is 3.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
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
            "`0 < 1` is True, so 3 - the front of the queue - is the node to the right of 2. It is peeked, not popped.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "i < size − 1", left: "0", op: "<", right: "1", result: "True", verdict: "match", verdictText: "connect to the front" },
            { kind: "hash", label: "queue", entries: [{ key: "q[0]", value: "3", state: "found" }] },
          ],
        },
        {
          title: "2.next = 3",
          body: "The link is written: `2.next = queue[0] = 3`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active", tag: "next → 3" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "next pointers", entries: [{ key: "2", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Enqueue 4 and 5",
          body:
            "Children of 2: 4 and 5. Queue: `[3, 4, 5]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L", state: "compare" },
                { label: "5", parent: 1, side: "R", state: "compare" },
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
            "Pop 3: `i = 1`, `size = 2`, and the queue starts with `[4, 5]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L", state: "compare" },
                { label: "5", parent: 1, side: "R", state: "compare" },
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
            "3 is the rightmost node of level 1, so no link is made: `1 < 1` is False.",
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
          title: "Only the right child 7 is queued",
          body:
            "Now the irregular shape matters: 3 has **no left child**, so only 7 is appended (the `if node.right` check). The queue is `[4, 5, 7]` - in level order 7 comes directly after 5, which is exactly the link the next level needs.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "4" },
                { key: "q[1]", value: "5" },
                { key: "q[2]", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Last level: 4→5→7, then done",
          body:
            "Pop 4, front 5 → `4.next = 5`; pop 5, front 7 → `5.next = 7`; pop 7 - last, no next. None of the leaves has children, so the queue drains and the loop ends.\n\nEach node enters and leaves the queue once: O(n) time, O(n) space.",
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
                { key: "5", value: "7" },
                { key: "7", value: "NULL" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,#,2,3,#,4,5,7,#]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "children-list",
      name: "Collect each level as a list",
      tagline: "Walk the current level through its next pointers, gather the children in order, then link the list index by index.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "head = root",
        "while head:",
        "    children = []",
        "    cur = head",
        "    while cur:",
        "        if cur.left: children.append(cur.left)",
        "        if cur.right: children.append(cur.right)",
        "        cur = cur.next",
        "    for i in range(len(children) - 1):",
        "        children[i].next = children[i + 1]",
        "    head = children[0] if children else None",
      ],
      code: `def connect(root):
    head = root
    while head:
        children = []
        cur = head
        while cur:
            if cur.left:
                children.append(cur.left)
            if cur.right:
                children.append(cur.right)
            cur = cur.next
        for i in range(len(children) - 1):
            children[i].next = children[i + 1]
        head = children[0] if children else None
    return root`,
      steps: [
        {
          title: "head = 1",
          body:
            "The previous level is already a linked list through `next`, so the next level can be collected by walking it. `head` is where the walk starts.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 1 · 2 3 · 4 5 7",
            },
            { kind: "vars", items: [{ name: "head", value: "1" }] },
          ],
        },
        {
          title: "Start the collection at 1",
          body:
            "A fresh `children` list and `cur = head`. The inner loop will visit the whole level - here just the root.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "children", value: "[]" },
                { name: "cur", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 contributes 2 and 3",
          body:
            "For `cur = 1`: left child 2 is appended, then right child 3. The list preserves left-to-right order, which is what the next pointers must follow.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "children", value: "[2, 3]", state: "new" }] },
          ],
        },
        {
          title: "i = 0: 2.next = 3",
          body:
            "`cur` has no `next`, so the walk ends with `children = [2, 3]`. The link loop pairs each entry with the one after it: `2.next = 3`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active", tag: "next → 3" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "level 1 chain",
              entries: [
                { key: "2", value: "3", state: "new" },
                { key: "3", value: "NULL", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Drop to head = 2",
          body:
            "The first child becomes the next level's head. Level 1 is now a proper linked list, so the walk can use `next` instead of a queue.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "head", value: "2", state: "active" }] },
          ],
        },
        {
          title: "From 2 collect 4 and 5",
          body:
            "`cur = 2` contributes both children: `children = [4, 5]`, then `cur = cur.next = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L", state: "compare" },
                { label: "5", parent: 1, side: "R", state: "compare" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "children", value: "[4, 5]", state: "new" }, { name: "cur", value: "3" }] },
          ],
        },
        {
          title: "Walk to cur = 3",
          body:
            "The `next` pointer of 2 leads to 3 - no queue needed. 3 has no left child, so only its right child will be appended.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "cur", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3 contributes only 7",
          body:
            "`3.left` is `None`, so nothing is appended for it; `3.right` is 7, so the list becomes `[4, 5, 7]`. Missing children simply do not take a slot - that is why 7 ends up right after 5.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "children", value: "[4, 5, 7]", state: "new" }] },
          ],
        },
        {
          title: "i = 0: 4.next = 5",
          body:
            "Pair index 0 with index 1: `4.next = 5`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active", tag: "next → 5" },
                { label: "5", parent: 1, side: "R", state: "active" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "level 2 chain",
              entries: [
                { key: "4", value: "5", state: "new" },
                { key: "5", value: "?" },
                { key: "7", value: "NULL", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 5.next = 7",
          body:
            "Pair index 1 with index 2: `5.next = 7`. The index-based loop does not care that 1 would have been 3's left child - the list has already closed the gap.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R", state: "active", tag: "next → 7" },
                { label: "7", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "hash", label: "level 2 chain", entries: [{ key: "4", value: "5" }, { key: "5", value: "7", state: "new" }, { key: "7", value: "NULL", state: "muted" }] },
          ],
        },
        {
          title: "head = 4 → empty list → done",
          body:
            "`head = children[0] = 4`. The leaves produce no children, so the next `children` list is empty and `head` becomes `None`.\n\nEach node is collected once and linked once: O(n) time, O(w) space for the widest level.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "children", value: "[]", state: "muted" },
                { name: "head", value: "None", state: "muted" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,#,2,3,#,4,5,7,#]",
              sub: "O(n) time · O(w) space",
            },
          ],
        },
      ],
    },
    {
      id: "dummy-node",
      name: "O(1) space with a dummy head",
      tagline: "Build the next level as a linked list behind a dummy node - tail.next always appends, tail follows.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "head = root",
        "while head:",
        "    dummy = tail = Node(0)",
        "    cur = head",
        "    while cur:",
        "        if cur.left: tail = tail.next = cur.left",
        "        if cur.right: tail = tail.next = cur.right",
        "        cur = cur.next",
        "    head = dummy.next",
      ],
      code: `def connect(root):
    head = root
    while head:
        dummy = tail = Node(0)
        cur = head
        while cur:
            if cur.left:
                tail = tail.next = cur.left
            if cur.right:
                tail = tail.next = cur.right
            cur = cur.next
        head = dummy.next
    return root`,
      steps: [
        {
          title: "head = 1",
          body:
            "The children-list approach kept a list of the next level. It can be replaced by a linked list: a **dummy** node whose `next` will hold the first child, plus a `tail` that appends.\n\n`head` starts at the root.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 1 · 2 3 · 4 5 7",
            },
            { kind: "vars", items: [{ name: "head", value: "1" }] },
          ],
        },
        {
          title: "Fresh dummy and tail",
          body:
            "For each level: `dummy = Node(0)` and `tail = dummy`. The dummy is a sentinel - never part of the answer - so `tail.next = child` works even for the first child.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "next-level chain",
              entries: [{ key: "dummy", value: "→ ?", state: "muted" }],
              emptyHint: "tail = dummy",
            },
            { kind: "vars", items: [{ name: "dummy", value: "Node(0)" }, { name: "tail", value: "dummy" }] },
          ],
        },
        {
          title: "cur = 1: children are 2 and 3",
          body:
            "`cur` walks the current level. At 1 it can see both children - the candidates for the chain.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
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
          title: "Append 2: dummy.next = 2",
          body:
            "`tail = tail.next = cur.left` does two things at once: `dummy.next` becomes 2, and `tail` moves onto 2 so the next append lands after it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "next-level chain",
              entries: [{ key: "dummy", value: "2", state: "new" }],
            },
            { kind: "vars", items: [{ name: "tail", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Append 3: 2.next = 3",
          body:
            "`cur.right` is 3: `tail.next = 3` and `tail` becomes 3. The chain behind the dummy is `dummy → 2 → 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "next-level chain",
              entries: [
                { key: "dummy", value: "2" },
                { key: "2", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "tail", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Level done: head = dummy.next = 2",
          body:
            "`cur = cur.next` is `None`, so the level is finished. `head = dummy.next` grabs the first child - the dummy itself is discarded.\n\nLevel 1 is ready to be walked.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "next-level chain", entries: [{ key: "dummy", value: "2" }, { key: "2", value: "3" }] },
            { kind: "vars", items: [{ name: "head", value: "2", state: "active" }] },
          ],
        },
        {
          title: "cur = 2: children 4 and 5",
          body:
            "A new dummy is created for level 2, and `cur` starts at 2. Both children exist.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "compare" },
                { label: "5", parent: 1, side: "R", state: "compare" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "2" },
                { name: "cur.left", value: "4" },
                { name: "cur.right", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Append 4",
          body: "`dummy.next = 4`, `tail = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "next-level chain", entries: [{ key: "dummy", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Append 5",
          body: "`4.next = 5`, `tail = 5`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R", state: "active" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "next-level chain",
              entries: [
                { key: "dummy", value: "4" },
                { key: "4", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "cur = 2.next = 3",
          body:
            "`cur = cur.next` moves along level 1. At 3, `cur.left` is `None` - the left append will be skipped.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "cur", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Only 7 exists → append it",
          body:
            "`3.left` is `None`, so that `if` does nothing. `3.right` is 7: `5.next = 7`, `tail = 7`. The chain is `dummy → 4 → 5 → 7` - the gap closed exactly like in the list approach, with no list at all.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "next-level chain",
              entries: [
                { key: "dummy", value: "4" },
                { key: "4", value: "5" },
                { key: "5", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "head = 4: no children → done",
          body:
            "`head = dummy.next = 4`. The leaves add nothing, so the next dummy stays empty and `head` becomes `None`.\n\nEvery node is visited once and each child is appended in O(1): O(n) time, O(1) extra space - the optimal approach.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "next pointers at the end",
              entries: [
                { key: "2", value: "3" },
                { key: "3", value: "NULL" },
                { key: "4", value: "5" },
                { key: "5", value: "7" },
                { key: "7", value: "NULL" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,#,2,3,#,4,5,7,#]",
              sub: "O(n) time · O(1) space - the optimal approach",
            },
          ],
        },
      ],
    },
  ],
};
