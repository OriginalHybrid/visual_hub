import type { Lesson } from "../../lib/types";

export const lcaBST: Lesson = {
  question: 235,
  statement:
    "Given the `root` of a binary search tree and two nodes `p` and `q`, return their lowest common ancestor (LCA): the lowest node in the tree that has both `p` and `q` as descendants. A node may be a descendant of itself.",
  example: {
    input: "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8",
    output: "6",
    explanation:
      "2 lies in the left subtree of 6 and 8 in its right subtree, so their paths split exactly at 6.",
  },
  tags: ["Tree", "Binary Search Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "paths-then-compare",
      name: "Paths then compare",
      tagline: "Record the root-to-p and root-to-q paths, then return the last node they share.",
      time: "O(h)",
      space: "O(h)",
      pseudocode: [
        "path_to(target):                # BST walk down to target",
        "    node, path = root, []",
        "    while node != target:",
        "        path.append(node)",
        "        node = node.left if target.val < node.val else node.right",
        "    return path + [target]",
        "path_p, path_q = path_to(p), path_to(q)",
        "i = 0",
        "while i < min(len(path_p), len(path_q)) and path_p[i] == path_q[i]:",
        "    i += 1",
        "return path_p[i - 1]            # deepest shared node",
      ],
      code: `def lca(root, p, q):
    def path_to(target):
        node, path = root, []
        while node != target:
            path.append(node)
            node = node.left if target.val < node.val else node.right
        return path + [target]

    path_p = path_to(p)
    path_q = path_to(q)
    i = 0
    while i < min(len(path_p), len(path_q)) and path_p[i] == path_q[i]:
        i += 1
    return path_p[i - 1]`,
      steps: [
        {
          title: "Two paths share one prefix",
          body:
            "Every ancestor of a node appears on the path from the root down to it. So the ancestors of `p = 2` form one path, the ancestors of `q = 8` another - and the **lowest common ancestor is the last node both paths share**.\n\nIn a BST each path is easy to find: at every node compare the target with `node.val`, go left when it is smaller and right when it is larger. The example tree in level order is 6 · 2 8 · 0 4 7 9 · ∅ ∅ 3 5.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
              caption: "6 at the root: 2 on the left, 8 on the right",
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "q", value: "8" },
                { name: "goal", value: "last shared ancestor" },
              ],
            },
          ],
        },
        {
          title: "Walk to p: compare 2 with 6",
          body:
            "Start at the root. `node = 6` is not the target, so it is appended to the path and we decide the next move: `2 < 6` is true, so the walk goes down the left edge.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            {
              kind: "calc",
              label: "target 2 vs node 6",
              left: "2",
              op: "<",
              right: "6",
              result: "True",
              verdictText: "target is smaller → go left",
            },
            { kind: "vars", items: [{ name: "path", value: "[6]" }] },
          ],
        },
        {
          title: "2 == target → path_p = [6, 2]",
          body:
            "At node 2 the loop condition `node != target` is false, so the walk ends. The function returns `path + [target] = [6] + [2]`.\n\nThat is the complete ancestor chain of 2, root first.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "node == target",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "stop the walk",
            },
            {
              kind: "array",
              label: "path_p",
              values: [6, 2],
              states: { 0: "visited", 1: "found" },
            },
          ],
        },
        {
          title: "Walk to q: compare 8 with 6",
          body:
            "The same procedure for 8. At the root: `8 < 6` is false - 8 is larger - so the branch takes `node.right` instead.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            {
              kind: "calc",
              label: "target 8 vs node 6",
              left: "8",
              op: "<",
              right: "6",
              result: "False",
              verdictText: "8 > 6 → go right",
            },
            { kind: "vars", items: [{ name: "path", value: "[6]" }] },
          ],
        },
        {
          title: "path_q = [6, 8]",
          body:
            "At node 8 we are at the target, so `path_q = [6, 8]`.\n\nBoth paths start with 6 - the root is always a common ancestor. The real question is how deep the sharing goes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6" },
                { label: "2", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R", state: "found" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
            },
            {
              kind: "array",
              label: "path_q",
              values: [6, 8],
              states: { 0: "visited", 1: "found" },
            },
          ],
        },
        {
          title: "Compare index 0: 6 == 6",
          body:
            "Line up the two paths and compare from index `i = 0`. Both hold 6, so 6 is a common ancestor - advance `i` to 1 and keep going.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "path_p",
              values: [6, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "path_q",
              values: [6, 8],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "6",
              op: "==",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "shared → i becomes 1",
            },
          ],
        },
        {
          title: "Compare index 1: 2 vs 8",
          body:
            "At `i = 1` the paths hold 2 and 8 - different nodes. The shared prefix ends here, the loop stops with `i = 1`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "path_p",
              values: [6, 2],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "path_q",
              values: [6, 8],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "8",
              result: "False",
              verdictText: "differ → stop",
            },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "Return path_p[0] = 6",
          body:
            "The last shared index was `i − 1 = 0`, so the answer is `path_p[0] = 6`.\n\nSanity check: 2 sits only in 6's left subtree and 8 only in its right subtree - 6 is exactly where the two paths separate.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "path_p",
              values: [6, 2],
              states: { 0: "found", 1: "out" },
            },
            {
              kind: "array",
              label: "path_q",
              values: [6, 8],
              states: { 0: "found", 1: "out" },
            },
            { kind: "answer", label: "return", value: "6", sub: "deepest shared ancestor" },
          ],
        },
      ],
    },
    {
      id: "recursive-split",
      name: "Recursive split point",
      tagline: "Descend while p and q fall on the same side; the first node that separates them is the LCA.",
      time: "O(h)",
      space: "O(h)",
      pseudocode: [
        "if p.val < root.val and q.val < root.val:",
        "    return lca(root.left)         # both on the left",
        "if p.val > root.val and q.val > root.val:",
        "    return lca(root.right)        # both on the right",
        "return root                      # p and q split here",
      ],
      code: `def lca(root, p, q):
    if p.val < root.val and q.val < root.val:
        return lca(root.left, p, q)
    if p.val > root.val and q.val > root.val:
        return lca(root.right, p, q)
    return root`,
      steps: [
        {
          title: "The split point is the LCA",
          body:
            "In a BST everything left of a node is smaller and everything right is larger. If both `p` and `q` are smaller than `root`, they both live in the left subtree - so the LCA does too. If both are larger, the same argument sends us right.\n\nThe moment they are **not on the same side**, `root` separates them (one left, one right - or one is the root itself), so root is the lowest common ancestor.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
              caption: "BST: left subtree < node < right subtree",
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "q", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Left check: 2 < 6, 8 < 6?",
          body:
            "Evaluate the first condition piece by piece. `2 < 6` is true, but `8 < 6` is false - the `and` is false, so the left branch is skipped.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "8", parent: 0, side: "R", state: "compare" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "p vs root",
              left: "2",
              op: "<",
              right: "6",
              result: "True",
            },
            {
              kind: "calc",
              label: "q vs root",
              left: "8",
              op: "<",
              right: "6",
              result: "False",
            },
            { kind: "vars", items: [{ name: "both left?", value: "False" }] },
          ],
        },
        {
          title: "Right check: 2 > 6, 8 > 6?",
          body:
            "Same for the right side: `2 > 6` is false while `8 > 6` is true - the `and` is false again, so no descent to the right either.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "8", parent: 0, side: "R", state: "compare" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "p vs root",
              left: "2",
              op: ">",
              right: "6",
              result: "False",
            },
            {
              kind: "calc",
              label: "q vs root",
              left: "8",
              op: ">",
              right: "6",
              result: "True",
            },
            { kind: "vars", items: [{ name: "both right?", value: "False" }] },
          ],
        },
        {
          title: "Neither → return 6",
          body:
            "Both descent checks failed: p is on the left of 6 and q is on the right. 6 is exactly the node where they split, so return the current root - no further call is needed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "found" },
                { label: "2", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p side", value: "left" },
                { name: "q side", value: "right" },
                { name: "return", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Descent demo: p = 3, q = 5",
          body:
            "The example stopped at the first call, so watch the same code with a pair that must descend. At 6: `3 < 6` and `5 < 6` are both true → recurse into the left child 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "p vs root",
              left: "3",
              op: "<",
              right: "6",
              result: "True",
            },
            {
              kind: "calc",
              label: "q vs root",
              left: "5",
              op: "<",
              right: "6",
              result: "True",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lca(2, 3, 5)", state: "active" },
                { name: "lca(6, 3, 5)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 2: both larger → go right",
          body:
            "At node 2: `3 > 2` and `5 > 2` are both true. The left check fails, the second branch fires, and the call moves to the right child 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "p vs node",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
            },
            {
              kind: "calc",
              label: "q vs node",
              left: "5",
              op: ">",
              right: "2",
              result: "True",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lca(4, 3, 5)", state: "active" },
                { name: "lca(2, 3, 5)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 4: one each side → 4 splits them",
          body:
            "At node 4: `3 < 4` is true but `5 < 4` is false; `3 > 4` is false but `5 > 4` is true. Neither `and` holds, so 4 separates 3 and 5 - it is their LCA.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6" },
                { label: "2", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "p vs node",
              left: "3",
              op: "<",
              right: "4",
              result: "True",
            },
            {
              kind: "calc",
              label: "q vs node",
              left: "5",
              op: "<",
              right: "4",
              result: "False",
            },
            {
              kind: "calc",
              label: "p vs node",
              left: "3",
              op: ">",
              right: "4",
              result: "False",
            },
            {
              kind: "calc",
              label: "q vs node",
              left: "5",
              op: ">",
              right: "4",
              result: "True",
            },
            { kind: "vars", items: [{ name: "LCA(3, 5)", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Back to the example: 6",
          body:
            "For `p = 2, q = 8` the very first call already split them, so the recursion never descended. Worst case it follows one root-to-node path: O(h) calls and O(h) stack space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "found" },
                { label: "2", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: "O(h) time · O(h) stack space" },
          ],
        },
      ],
    },
    {
      id: "iterative-split",
      name: "Iterative split point",
      tagline: "Same descent, but with a while loop: move one pointer until p and q sit on different sides.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "node = root",
        "while node:",
        "    if p.val < node.val and q.val < node.val:",
        "        node = node.left",
        "    elif p.val > node.val and q.val > node.val:",
        "        node = node.right",
        "    else:",
        "        break",
        "return node",
      ],
      code: `def lca(root, p, q):
    node = root
    while node:
        if p.val < node.val and q.val < node.val:
            node = node.left
        elif p.val > node.val and q.val > node.val:
            node = node.right
        else:
            break
    return node`,
      steps: [
        {
          title: "Same rule, one pointer",
          body:
            "The recursion only ever uses its return value to pass the same node back up - nothing is computed after the call returns. So it can be a loop: keep one `node` pointer and move it down until p and q are no longer on the same side.\n\nNo call stack at all: O(1) extra space.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "q", value: "8" },
                { name: "node", value: "6" },
              ],
            },
          ],
        },
        {
          title: "At 6: are both smaller?",
          body:
            "Compute the first condition with node = 6: `2 < 6` is true, `8 < 6` is false → the `and` is false, so we do not go left.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "8", parent: 0, side: "R", state: "compare" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "calc", label: "p < node", left: "2", op: "<", right: "6", result: "True" },
            { kind: "calc", label: "q < node", left: "8", op: "<", right: "6", result: "False" },
            { kind: "vars", items: [{ name: "both smaller?", value: "False" }] },
          ],
        },
        {
          title: "At 6: are both larger?",
          body:
            "Now the `elif`: `2 > 6` is false while `8 > 6` is true → false again. Neither branch applies.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "8", parent: 0, side: "R", state: "compare" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "calc", label: "p > node", left: "2", op: ">", right: "6", result: "False" },
            { kind: "calc", label: "q > node", left: "8", op: ">", right: "6", result: "True" },
            { kind: "vars", items: [{ name: "both larger?", value: "False" }] },
          ],
        },
        {
          title: "Else → break at 6",
          body:
            "Neither condition holds, which means p < 6 < q: they sit on opposite sides. The `else` breaks the loop, leaving `node` on the split point.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "found" },
                { label: "2", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "p side", value: "left" },
                { name: "q side", value: "right" },
                { name: "action", value: "break", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Descent demo: p = 3, q = 5 at 6",
          body:
            "If the pair were 3 and 5, the first condition would be true at 6 (`3 < 6` and `5 < 6`), so the loop would move `node` to the left child.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            { kind: "calc", label: "p < node", left: "3", op: "<", right: "6", result: "True" },
            { kind: "calc", label: "q < node", left: "5", op: "<", right: "6", result: "True" },
            { kind: "vars", items: [{ name: "node", value: "2", state: "new" }] },
          ],
        },
        {
          title: "At 2: both larger → node = 4",
          body:
            "At 2: `3 < 2` is false, so the first branch is skipped; `3 > 2` and `5 > 2` are true, so the `elif` moves `node` to the right child 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 4 }],
            },
            { kind: "calc", label: "p > node", left: "3", op: ">", right: "2", result: "True" },
            { kind: "calc", label: "q > node", left: "5", op: ">", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "node", value: "4", state: "new" }] },
          ],
        },
        {
          title: "At 4: split → break",
          body:
            "At 4: `3 < 4` is true but `5 < 4` is false; `3 > 4` is false but `5 > 4` is true. Neither branch holds, so the loop breaks on the LCA of 3 and 5.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6" },
                { label: "2", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 4 }],
            },
            { kind: "calc", label: "p < node", left: "3", op: "<", right: "4", result: "True" },
            { kind: "calc", label: "q < node", left: "5", op: "<", right: "4", result: "False" },
            { kind: "calc", label: "p > node", left: "3", op: ">", right: "4", result: "False" },
            { kind: "calc", label: "q > node", left: "5", op: ">", right: "4", result: "True" },
            { kind: "vars", items: [{ name: "LCA(3, 5)", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return node = 6",
          body:
            "Back to the actual example: the loop broke on its first iteration, so `node` is still 6. Return it.\n\nOne comparison pair per level, no recursion - O(h) time and O(1) space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "6", state: "found" },
                { label: "2", parent: 0, side: "L" },
                { label: "8", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "L" },
                { label: "9", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "L" },
                { label: "5", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "answer", label: "return", value: "6", sub: "O(h) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
