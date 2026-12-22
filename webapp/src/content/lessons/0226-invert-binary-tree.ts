import type { Lesson } from "../../lib/types";

export const invertBinaryTree: Lesson = {
  question: 226,
  statement:
    "Given the `root` of a binary tree, invert it - mirror every node's left and right subtrees - and return the root.",
  example: {
    input: "root = [4, 2, 7, 1, 3, 6, 9]",
    output: "[4, 7, 2, 9, 6, 3, 1]",
    explanation:
      "Every node swaps its children: 4's children 2 and 7 trade places, 2's children 1 and 3 become 3 and 1, 7's children 6 and 9 become 9 and 6.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "bfs-queue",
      name: "BFS with a queue",
      tagline: "Visit nodes level by level: swap each node's children, then enqueue the swapped children.",
      time: "O(n)",
      space: "O(width)",
      pseudocode: [
        "if root is None: return None",
        "q = [root]",
        "while q:",
        "    node = q.popleft()",
        "    swap node.left and node.right",
        "    for child in (node.left, node.right):",
        "        if child: q.append(child)",
        "return root",
      ],
      code: `from collections import deque
def invert_tree(root):
    if root is None:
        return None
    q = deque([root])
    while q:
        node = q.popleft()
        node.left, node.right = node.right, node.left
        for child in (node.left, node.right):
            if child:
                q.append(child)
    return root`,
      steps: [
        {
          title: "Queue starts with the root",
          body:
            "Breadth-first inversion: visit every node with a queue, swap its two children, then enqueue whichever children exist.\n\nA queue is FIFO, so the tree is processed level by level. Start with just the root, 4.",
          pseudoLine: 2,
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
                { label: "6", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: [4],
              pointers: [{ name: "front", index: 0 }],
              caption: "FIFO: popleft takes the oldest entry",
            },
          ],
        },
        {
          title: "Pop 4 → node = 4",
          body:
            "`popleft` removes the front. Now `node = 4`, and its children are `left = 2` and `right = 7` - shown here **before** anything changes.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "7", parent: 0, side: "R", state: "compare" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
              ],
              caption: "before the swap: left child 2, right child 7",
            },
            { kind: "array", label: "queue", values: [], caption: "empty after the pop" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "4", state: "active" },
                { name: "node.left", value: "2" },
                { name: "node.right", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Swap 4's children",
          body:
            "`node.left, node.right = node.right, node.left` puts 7 in the left slot and 2 in the right slot.\n\nAfter the swap 4's left slot holds 7 and its right slot holds 2 - the same two child slots, mirrored.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "7", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "6", parent: 1, side: "L" },
                { label: "9", parent: 1, side: "R" },
                { label: "1", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
              caption: "after the swap: left child 7, right child 2",
            },
            {
              kind: "vars",
              items: [
                { name: "node.left", value: "7", state: "found" },
                { name: "node.right", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Enqueue 7, then 2",
          body:
            "The loop visits the **swapped** children: first `node.left = 7`, then `node.right = 2`. Both exist, so both are appended.\n\nQueue: `[7, 2]` - 7 will be processed first.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L", state: "active" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "6", parent: 1, side: "L" },
                { label: "9", parent: 1, side: "R" },
                { label: "1", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
            },
            { kind: "array", label: "queue", values: [7, 2], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop 7 → children 6, 9",
          body:
            "Next in line is 7. Its children are `left = 6` and `right = 9` - again shown before the swap.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "compare" },
                { label: "9", parent: 1, side: "R", state: "compare" },
                { label: "1", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
              caption: "before the swap: left child 6, right child 9",
            },
            { kind: "array", label: "queue", values: [2], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "7", state: "active" },
                { name: "node.left", value: "6" },
                { name: "node.right", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Swap 7's children",
          body: "Now 7's left slot holds 9 and its right slot holds 6.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R" },
                { label: "9", parent: 1, side: "L", state: "found" },
                { label: "6", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
              caption: "after the swap: left child 9, right child 6",
            },
            {
              kind: "vars",
              items: [
                { name: "node.left", value: "9", state: "found" },
                { name: "node.right", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Enqueue 9, then 6",
          body: "Both swapped children exist, so the queue grows to `[2, 9, 6]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "9", parent: 1, side: "L", state: "active" },
                { label: "6", parent: 1, side: "R", state: "active" },
                { label: "1", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
            },
            { kind: "array", label: "queue", values: [2, 9, 6], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop 2 → children 1, 3",
          body: "`node = 2` with `left = 1` and `right = 3`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "9", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "1", parent: 2, side: "L", state: "compare" },
                { label: "3", parent: 2, side: "R", state: "compare" },
              ],
              caption: "before the swap: left child 1, right child 3",
            },
            { kind: "array", label: "queue", values: [9, 6], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2", state: "active" },
                { name: "node.left", value: "1" },
                { name: "node.right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Swap 2's children",
          body: "2's left slot now holds 3 and its right slot holds 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "9", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "3", parent: 2, side: "L", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              caption: "after the swap: left child 3, right child 1",
            },
            {
              kind: "vars",
              items: [
                { name: "node.left", value: "3", state: "found" },
                { name: "node.right", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Enqueue 3, then 1",
          body: "Queue: `[9, 6, 3, 1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "9", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "3", parent: 2, side: "L", state: "active" },
                { label: "1", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "array", label: "queue", values: [9, 6, 3, 1], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Leaves: nothing to swap",
          body:
            "9, 6, 3 and 1 have no children: the swap exchanges two Nones and the loop enqueues nothing. The queue drains and `while q` becomes False.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "9", parent: 1, side: "L", state: "found" },
                { label: "6", parent: 1, side: "R", state: "found" },
                { label: "3", parent: 2, side: "L", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              caption: "four leaves, no children",
            },
            { kind: "array", label: "queue", values: [], caption: "empty → loop ends" },
          ],
        },
        {
          title: "Return root",
          body:
            "Every node was swapped exactly once: the level order is now `[4, 7, 2, 9, 6, 3, 1]`.\n\nThe root object never changed - only the links inside it - so returning it is enough.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "7", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "9", parent: 1, side: "L", state: "found" },
                { label: "6", parent: 1, side: "R", state: "found" },
                { label: "3", parent: 2, side: "L", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[4, 7, 2, 9, 6, 3, 1]", sub: "inverted level order · O(n) time" },
          ],
        },
      ],
    },
    {
      id: "dfs-stack",
      name: "DFS with a stack",
      tagline: "The same loop with LIFO order: swap a node's children, push them, and dive instead of sweeping.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None: return None",
        "stack = [root]",
        "while stack:",
        "    node = stack.pop()",
        "    swap node.left and node.right",
        "    for child in (node.left, node.right):",
        "        if child: stack.append(child)",
        "return root",
      ],
      code: `def invert_tree(root):
    if root is None:
        return None
    stack = [root]
    while stack:
        node = stack.pop()
        node.left, node.right = node.right, node.left
        for child in (node.left, node.right):
            if child:
                stack.append(child)
    return root`,
      steps: [
        {
          title: "Same loop, LIFO instead",
          body:
            "Replace the queue with a stack: `pop` takes the **newest** entry, so the walk dives into one subtree instead of finishing a level.\n\nStart with the root on the stack.",
          pseudoLine: 2,
          codeLine: 4,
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
                { label: "6", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            { kind: "array", label: "stack", values: [4], pointers: [{ name: "top", index: 0 }], caption: "top at the right" },
          ],
        },
        {
          title: "Pop 4 → children 2, 7",
          body:
            "The stack is empty again. `node = 4` with `left = 2` and `right = 7` - before the swap.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "7", parent: 0, side: "R", state: "compare" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
              ],
              caption: "before the swap: left child 2, right child 7",
            },
            { kind: "array", label: "stack", values: [], caption: "empty after the pop" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "4", state: "active" },
                { name: "node.left", value: "2" },
                { name: "node.right", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Swap 4's children",
          body: "4's left slot becomes 7 and its right slot becomes 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "7", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "6", parent: 1, side: "L" },
                { label: "9", parent: 1, side: "R" },
                { label: "1", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node.left", value: "7", state: "found" },
                { name: "node.right", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Push 7, then 2",
          body:
            "Both swapped children are real, so both are pushed: 7 first, 2 second.\n\nBecause a stack is LIFO, 2 sits on top and is processed next - depth-first.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "6", parent: 1, side: "L" },
                { label: "9", parent: 1, side: "R" },
                { label: "1", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
            },
            {
              kind: "array",
              label: "stack",
              values: [7, 2],
              pointers: [{ name: "top", index: 1 }],
              states: { 1: "active" },
              caption: "top at the right - 2 pops first",
            },
          ],
        },
        {
          title: "Pop 2 → children 1, 3",
          body: "`node = 2` with `left = 1` and `right = 3`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "6", parent: 1, side: "L" },
                { label: "9", parent: 1, side: "R" },
                { label: "1", parent: 2, side: "L", state: "compare" },
                { label: "3", parent: 2, side: "R", state: "compare" },
              ],
              caption: "before the swap: left child 1, right child 3",
            },
            { kind: "array", label: "stack", values: [7], pointers: [{ name: "top", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2", state: "active" },
                { name: "node.left", value: "1" },
                { name: "node.right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Swap 2's children",
          body: "2's left slot becomes 3 and its right slot becomes 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "6", parent: 1, side: "L" },
                { label: "9", parent: 1, side: "R" },
                { label: "3", parent: 2, side: "L", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Push 3, then 1",
          body: "Stack: `[7, 3, 1]` - 1 is on top and pops next.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "9", parent: 1, side: "R" },
                { label: "3", parent: 2, side: "L", state: "visited" },
                { label: "1", parent: 2, side: "R", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "stack",
              values: [7, 3, 1],
              pointers: [{ name: "top", index: 2 }],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "Pop 1, then 3 - leaves",
          body:
            "1 has no children: the swap exchanges two Nones and nothing is pushed. Same for 3.\n\nThe stack is back to `[7]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "9", parent: 1, side: "R" },
                { label: "3", parent: 2, side: "L", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "array", label: "stack", values: [7], pointers: [{ name: "top", index: 0 }] },
          ],
        },
        {
          title: "Pop 7 → children 6, 9",
          body: "Finally the right subtree: `node = 7` with `left = 6` and `right = 9`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "compare" },
                { label: "9", parent: 1, side: "R", state: "compare" },
                { label: "3", parent: 2, side: "L" },
                { label: "1", parent: 2, side: "R" },
              ],
              caption: "before the swap: left child 6, right child 9",
            },
            { kind: "array", label: "stack", values: [], caption: "empty after the pop" },
          ],
        },
        {
          title: "Swap 7's children",
          body: "7's left slot becomes 9 and its right slot becomes 6.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R" },
                { label: "9", parent: 1, side: "L", state: "found" },
                { label: "6", parent: 1, side: "R", state: "found" },
                { label: "3", parent: 2, side: "L" },
                { label: "1", parent: 2, side: "R" },
              ],
            },
          ],
        },
        {
          title: "Push 9, then 6",
          body:
            "Stack: `[9, 6]` with 6 on top. Both are leaves, so popping them swaps nothing and pushes nothing - the stack drains and the loop ends.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "7", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "9", parent: 1, side: "L", state: "visited" },
                { label: "6", parent: 1, side: "R", state: "active" },
                { label: "3", parent: 2, side: "L" },
                { label: "1", parent: 2, side: "R" },
              ],
            },
            {
              kind: "array",
              label: "stack",
              values: [9, 6],
              pointers: [{ name: "top", index: 1 }],
              states: { 0: "muted", 1: "muted" },
              caption: "two leaves - both no-ops",
            },
          ],
        },
        {
          title: "Stack empty → return root",
          body:
            "Nothing is left to process. Every node was swapped exactly once, in depth-first order.\n\nReturning the root yields the fully inverted tree `[4, 7, 2, 9, 6, 3, 1]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "7", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "9", parent: 1, side: "L", state: "found" },
                { label: "6", parent: 1, side: "R", state: "found" },
                { label: "3", parent: 2, side: "L", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "array", label: "stack", values: [], caption: "empty → loop ends" },
            { kind: "answer", label: "return", value: "[4, 7, 2, 9, 6, 3, 1]", sub: "same tree, depth-first order · O(n) time, O(h) space" },
          ],
        },
      ],
    },
    {
      id: "recursive-dfs",
      name: "Recursive DFS",
      tagline: "Invert both subtrees first, then swap the two finished results - four lines of real work.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None: return None",
        "left = invert_tree(root.left)",
        "right = invert_tree(root.right)",
        "root.left, root.right = right, left",
        "return root",
      ],
      code: `def invert_tree(root):
    if root is None:
        return None
    left = invert_tree(root.left)
    right = invert_tree(root.right)
    root.left, root.right = right, left
    return root`,
      steps: [
        {
          title: "Children first, swap after",
          body:
            "The recursive version trusts itself: invert the left subtree, invert the right subtree, then swap the two finished results into place.\n\n`root = 4` is not None, so the guard passes and the first call goes down the left side.",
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
                { label: "6", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "invert(4)", state: "active" }] },
          ],
        },
        {
          title: "Recurse left: invert(2)",
          body: "Line 4 calls `invert_tree(root.left)` = `invert(2)`. The parent frame waits for its result.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "invert(2)", state: "active" },
                { name: "invert(4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 2: recurse left invert(1)",
          body: "The same line runs inside `invert(2)`: `invert(2.left)` = `invert(1)`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "active" },
                { label: "3", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "invert(1)", state: "active" },
                { name: "invert(2)", state: "waiting" },
                { name: "invert(4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf 1: children hit the base case",
          body:
            "1 has no children, so `invert(1.left)` and `invert(1.right)` are calls on None - the base case returns None for each: `left = None`, `right = None`.\n\nThe swap exchanges two Nones, so nothing changes and the call returns 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "invert(1)", args: "returns 1", state: "returning" },
                { name: "invert(2)", state: "waiting" },
                { name: "invert(4)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "None", state: "muted" },
                { name: "right", value: "None", state: "muted" },
                { name: "returns", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Back at 2: right = invert(3)",
          body:
            "`invert(1)` returned 1, so `left = 1`. The next line calls `invert(2.right)` = `invert(3)`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "found" },
                { label: "3", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "invert(3)", state: "active" },
                { name: "invert(2)", state: "waiting" },
                { name: "invert(4)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "1", state: "found" }] },
          ],
        },
        {
          title: "3 is a leaf too → right = 3",
          body: "The same base case: `invert(3)` returns 3 unchanged, so `right = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "invert(3)", args: "returns 3", state: "returning" },
                { name: "invert(2)", state: "waiting" },
                { name: "invert(4)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "At 2: swap 1 and 3 → return 2",
          body:
            "Both subtrees are done, so the swap runs: `root.left, root.right = 3, 1`. `invert(2)` returns 2, and node 2 keeps its value with its children now exchanged.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "7", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L", state: "found" },
                { label: "1", parent: 1, side: "R", state: "found" },
                { label: "6", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
              ],
              caption: "after the swap: left child 3, right child 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "invert(2)", args: "returns 2", state: "returning" },
                { name: "invert(4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at 4: right = invert(7)",
          body:
            "`left = 2` is finished. Now the root calls `invert(4.right)` = `invert(7)` - and 7's children are 6 (left) and 9 (right), shown before any swap.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "7", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "compare" },
                { label: "9", parent: 2, side: "R", state: "compare" },
              ],
              caption: "before the swap: left child 6, right child 9",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "invert(7)", state: "active" },
                { name: "invert(4)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "2", state: "found" }] },
          ],
        },
        {
          title: "7's leaves 6, 9 swap → return 7",
          body:
            "`invert(6)` and `invert(9)` both return themselves, then 7 swaps them: its left slot holds 9 and its right slot holds 6. `invert(7)` returns 7.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L", state: "found" },
                { label: "6", parent: 2, side: "R", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "invert(7)", args: "returns 7", state: "returning" },
                { name: "invert(4)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "At 4: swap the finished subtrees",
          body:
            "`root.left, root.right = right, left` turns 4 into a mirror: the inverted 7-subtree moves left, the inverted 2-subtree moves right. Then `return root` hands the whole tree back.\n\nEvery node was touched once - O(n) time, O(h) recursion depth.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "7", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "9", parent: 1, side: "L", state: "found" },
                { label: "6", parent: 1, side: "R", state: "found" },
                { label: "3", parent: 2, side: "L", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              caption: "after the final swap: left subtree 7, right subtree 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "invert(4)", args: "returns 4", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "[4, 7, 2, 9, 6, 3, 1]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
