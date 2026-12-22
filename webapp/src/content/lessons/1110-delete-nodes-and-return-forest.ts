import type { Lesson } from "../../lib/types";

export const deleteNodesAndReturnForest: Lesson = {
  question: 1110,
  statement:
    "Given the `root` of a binary tree and `to_delete`, a list of values to remove, delete every node whose value appears in `to_delete`. Return the forest - the list of roots of all trees left behind. The order of the roots does not matter.",
  example: {
    input: "root = [1,2,3,4,5,6,7], to_delete = [3,5]",
    output: "[[1,2,4],[6],[7]]",
    explanation:
      "Deleting 3 splits its children 6 and 7 into their own trees; deleting 5 cuts it from 2. The remaining components are 1-2-4, 6 and 7, returned in any order.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "preorder-flag",
      name: "Pre-order with is_root",
      tagline: "Pass a flag down: a surviving node is a root only when its parent was deleted.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "forest = []",
        "def walk(node, is_root):",
        "    if node is None: return None",
        "    deleted = node.val in to_delete",
        "    if is_root and not deleted:",
        "        forest.append(node)",
        "    node.left = walk(node.left, deleted)",
        "    node.right = walk(node.right, deleted)",
        "    return None if deleted else node",
        "walk(root, True)",
        "return forest",
      ],
      code: `def del_nodes(root, to_delete):
    doomed = set(to_delete)
    forest = []

    def walk(node, is_root):
        if not node:
            return None
        deleted = node.val in doomed
        if is_root and not deleted:
            forest.append(node)
        node.left = walk(node.left, deleted)
        node.right = walk(node.right, deleted)
        return None if deleted else node

    walk(root, True)
    return forest`,
      steps: [
        {
          title: "The rule: a root has no surviving parent",
          body:
            "A node belongs in the forest when it survives **and** its parent is gone. `walk` carries that knowledge down as `is_root`, and the original root starts with `True`.\n\nEach call returns the node itself when it survives, or `None` when it was deleted - the parent stores that return value, which is how links get cut.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "walk", index: 0 }],
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(1)", args: "is_root=True", state: "active" }],
            },
            { kind: "vars", items: [{ name: "forest", value: "[]" }] },
          ],
        },
        {
          title: "1 ∈ {3,5}? No → deleted = False",
          body:
            "Every call begins with the same lookup: `deleted = node.val in doomed`. 1 is neither 3 nor 5, so `deleted` is False.\n\nNothing is appended yet - the membership result comes first.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "walk", index: 0 }],
            },
            {
              kind: "hash",
              label: "to_delete",
              entries: [
                { key: "3", value: "in set" },
                { key: "5", value: "in set" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "deleted", value: "False" },
              ],
            },
          ],
        },
        {
          title: "is_root and not deleted → append 1",
          body:
            "`True and not False` is true, so 1 starts a remaining tree: `forest = [1]`.\n\nThen the call recurses left and right, passing `deleted = False` down as the children's `is_root`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found" },
              pointers: [{ name: "walk", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(1)", args: "is_root=True", state: "active" }],
            },
            { kind: "vars", items: [{ name: "forest", value: "[1]" }] },
          ],
        },
        {
          title: "2 and 4 survive - no append",
          body:
            "`walk(2, False)`: 2 ∉ {3,5}, but `is_root` is False, so nothing is appended. Its left child 4 is a leaf - both children are None - so `walk(4)` returns 4 and `2.left` stays 4.\n\nOnly nodes whose parent was deleted can enter the forest.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 3: "active" },
              pointers: [{ name: "walk", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(4)", state: "active" },
                { name: "walk(2)", state: "waiting" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "forest", value: "[1]" }] },
          ],
        },
        {
          title: "5 ∈ {3,5}? Yes → deleted = True",
          body:
            "Now `walk(5, False)`. This time the lookup hits: 5 is in the set, so `deleted = True`.\n\nEven though 5 has no children, the flag matters to its caller.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "walk", index: 4 }],
            },
            {
              kind: "hash",
              label: "to_delete",
              entries: [
                { key: "3", value: "in set" },
                { key: "5", value: "in set", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(5)", state: "active" },
                { name: "walk(2)", state: "waiting" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "deleted", value: "True" }] },
          ],
        },
        {
          title: "5 returns None → 2.right = None",
          body:
            "Because 5 was deleted, `walk` returns `None`. The parent assignment `node.right = walk(node.right, deleted)` stores it, so 2's right pointer becomes None - the cut.\n\n5 has no children, so no new roots are needed here.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active", 3: "visited", 4: "out" },
              pointers: [{ name: "walk", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2)", state: "active" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "2.right", value: "None (cut)" }] },
          ],
        },
        {
          title: "3 ∈ {3,5}? Yes → deleted = True",
          body:
            "Back at the root, the right child is 3 - also in the set. `deleted = True` again.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 2: "active", 4: "out" },
              pointers: [{ name: "walk", index: 2 }],
            },
            {
              kind: "hash",
              label: "to_delete",
              entries: [
                { key: "3", value: "in set", state: "found" },
                { key: "5", value: "in set" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(3)", state: "active" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "deleted", value: "True" }] },
          ],
        },
        {
          title: "3 calls its children with is_root = True",
          body:
            "Before returning, 3 still recurses: `walk(6, True)` and `walk(7, True)`. Since `deleted` is True, the children are told their parent is gone - each may start a new tree.\n\nThat is why the flag is passed down instead of only checked at the top.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 2: "active", 4: "out", 5: "compare", 6: "compare" },
              pointers: [{ name: "walk", index: 5 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(6)", state: "active" },
                { name: "walk(3)", state: "waiting" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "is_root passed", value: "True" }] },
          ],
        },
        {
          title: "6: is_root → append 6",
          body:
            "First the lookup: 6 ∉ {3,5}. Then `is_root` is True, so 6 is appended: `forest = [1, 6]`. As a leaf it returns 6 to its parent.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 2: "visited", 4: "out", 5: "found" },
              pointers: [{ name: "walk", index: 5 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(6)", state: "active" },
                { name: "walk(3)", state: "waiting" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "forest", value: "[1, 6]" }] },
          ],
        },
        {
          title: "7: is_root → append 7",
          body:
            "Same story for 7: the lookup misses and `is_root` is True, giving `forest = [1, 6, 7]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 2: "visited", 4: "out", 5: "found", 6: "found" },
              pointers: [{ name: "walk", index: 6 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(7)", state: "active" },
                { name: "walk(3)", state: "waiting" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "forest", value: "[1, 6, 7]" }] },
          ],
        },
        {
          title: "Unwind: return the forest",
          body:
            "3 returned None, so `1.right = None`; 5 returned None, so `2.right = None`. The surviving components are 1-2-4, 6 and 7.\n\n`forest` is the answer - the order is just whatever the traversal discovered.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "out", 5: "found", 6: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1, 2, 4], [6], [7]]",
              sub: "three remaining trees",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-queue",
      name: "BFS with a queue",
      tagline: "Process the tree level by level, cutting deleted children the moment they are queued.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "forest = []",
        "queue = [(root, True)]",
        "while queue:",
        "    node, parent_deleted = queue.pop(0)",
        "    deleted = node.val in to_delete",
        "    if parent_deleted and not deleted:",
        "        forest.append(node)",
        "    for side in (left, right):",
        "        child = node.side",
        "        if child is None: continue",
        "        if child.val in to_delete: node.side = None",
        "        queue.append((child, deleted))",
        "return forest",
      ],
      code: `from collections import deque

def del_nodes(root, to_delete):
    doomed = set(to_delete)
    forest = []
    queue = deque([(root, True)])
    while queue:
        node, parent_deleted = queue.popleft()
        deleted = node.val in doomed
        if parent_deleted and not deleted:
            forest.append(node)
        for side in ("left", "right"):
            child = getattr(node, side)
            if child is None:
                continue
            if child.val in doomed:
                setattr(node, side, None)
            queue.append((child, deleted))
    return forest`,
      steps: [
        {
          title: "Same rule, level by level",
          body:
            "The queue stores `(node, parent_deleted)` pairs. When a node is popped: check whether it is deleted, then append it only if it survives **and** its parent was deleted.\n\nA deleted child is cut from its parent the moment it is discovered.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[(1, True)]" },
                { name: "forest", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Pop 1 → forest [1]",
          body:
            "The lookup misses (1 ∉ {3,5}), so `deleted = False`. `parent_deleted` is True, so 1 is a root: `forest = [1]`.\n\nNow its children are queued with `parent_deleted = False`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found" },
              pointers: [{ name: "popped", index: 0 }],
            },
            {
              kind: "hash",
              label: "to_delete",
              entries: [
                { key: "3", value: "in set" },
                { key: "5", value: "in set" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "parent_deleted", value: "True" },
                { name: "forest", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "Queueing children: 3 is deleted → cut",
          body:
            "While queueing 1's children, 2 is kept, but 3 is in the delete set - so `1.right` is set to None **before** 3 is even processed.\n\n3 still enters the queue, because its own children must be scanned.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 2: "out" },
              pointers: [{ name: "queued", index: 1 }],
            },
            {
              kind: "hash",
              label: "to_delete",
              entries: [
                { key: "3", value: "in set", state: "found" },
                { key: "5", value: "in set" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "1.right", value: "None" },
                { name: "queue", value: "[(2, False), (3, False)]" },
              ],
            },
          ],
        },
        {
          title: "Pop 2: parent survived → no append",
          body:
            "2 is not deleted, but `parent_deleted` is False, so the `if` fails and nothing is appended.\n\nQueueing its children: 4 joins the queue; 5 is deleted, so `2.right = None` right away.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active", 2: "out" },
              pointers: [{ name: "popped", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "parent_deleted", value: "False" },
                { name: "forest", value: "[1]" },
                { name: "2.right", value: "None" },
                { name: "queue", value: "[(3, False), (4, False), (5, False)]" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 (deleted) → queue 6 and 7",
          body:
            "3 is in the delete set, so no append happens. Its children are queued with `parent_deleted = True` - they are the candidates for new trees.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active", 5: "compare", 6: "compare" },
              pointers: [{ name: "popped", index: 2 }],
            },
            {
              kind: "hash",
              label: "to_delete",
              entries: [
                { key: "3", value: "in set", state: "found" },
                { key: "5", value: "in set" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "deleted", value: "True" },
                { name: "queue", value: "[(4, False), (5, False), (6, True), (7, True)]" },
              ],
            },
          ],
        },
        {
          title: "Pop 4: leaf, not a root",
          body:
            "4 survives and has no children; its parent 2 survived, so it is not appended. Nothing changes.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "visited", 3: "active" },
              pointers: [{ name: "popped", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "parent_deleted", value: "False" },
                { name: "forest", value: "[1]" },
                { name: "queue", value: "[(5, False), (6, True), (7, True)]" },
              ],
            },
          ],
        },
        {
          title: "Pop 5 (deleted) → nothing below",
          body:
            "5 was already cut from 2, and it has no children. No append, no new queue entries - the deleted check alone decides.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 4: "active" },
              pointers: [{ name: "popped", index: 4 }],
            },
            {
              kind: "hash",
              label: "to_delete",
              entries: [
                { key: "3", value: "in set" },
                { key: "5", value: "in set", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[(6, True), (7, True)]" }] },
          ],
        },
        {
          title: "Pop 6 → forest [1, 6]",
          body:
            "6 ∉ {3,5} and `parent_deleted` is True, so 6 becomes a root.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 5: "found" },
              pointers: [{ name: "popped", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "forest", value: "[1, 6]" },
                { name: "queue", value: "[(7, True)]" },
              ],
            },
          ],
        },
        {
          title: "Pop 7 → forest [1, 6, 7]",
          body:
            "Same for 7: it survives, its parent was deleted, so it is appended. The queue is now empty.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 6: "found" },
              pointers: [{ name: "popped", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "forest", value: "[1, 6, 7]" },
                { name: "queue", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Queue empty → return the forest",
          body:
            "Every node was visited once and every deleted node was unlinked exactly once. The forest holds the roots of the remaining trees.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "out", 5: "found", 6: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1, 2, 4], [6], [7]]",
              sub: "O(n) time · O(n) queue",
            },
          ],
        },
      ],
    },
    {
      id: "postorder-collect",
      name: "Post-order collect",
      tagline: "Clean the children first; when a node is deleted, its surviving children are already valid roots.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "forest = []",
        "def walk(node):",
        "    if node is None: return None",
        "    node.left = walk(node.left)",
        "    node.right = walk(node.right)",
        "    if node.val in to_delete:",
        "        if node.left: forest.append(node.left)",
        "        if node.right: forest.append(node.right)",
        "        return None",
        "    return node",
        "if walk(root): forest.append(root)",
        "return forest",
      ],
      code: `def del_nodes(root, to_delete):
    doomed = set(to_delete)
    forest = []

    def walk(node):
        if not node:
            return None
        node.left = walk(node.left)
        node.right = walk(node.right)
        if node.val in doomed:
            if node.left:
                forest.append(node.left)
            if node.right:
                forest.append(node.right)
            return None
        return node

    if walk(root):
        forest.append(root)
    return forest`,
      steps: [
        {
          title: "Decide after the children are done",
          body:
            "Post-order means: clean the left subtree, clean the right subtree, and only then look at the node.\n\nIf the node is deleted, its children have already been cleaned - they are exactly the trees that need rescuing, so they are appended right there. The return value tells the parent whether to keep the link.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "walk", index: 0 }],
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(1)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "forest", value: "[]" }] },
          ],
        },
        {
          title: "walk(4): leaf survives → returns 4",
          body:
            "4 has no children, so both recursive calls return None. Then 4 ∉ {3,5}, so `walk` returns 4 unchanged - the node itself.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 3: "active" },
              pointers: [{ name: "walk", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(4)", state: "active" },
                { name: "walk(2)", state: "waiting" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(5): 5 ∈ {3,5} → return None",
          body:
            "5 is deleted. It has no children, so there is nothing to rescue; it returns None and `2.right` becomes None.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "walk", index: 4 }],
            },
            {
              kind: "hash",
              label: "to_delete",
              entries: [
                { key: "3", value: "in set" },
                { key: "5", value: "in set", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(5)", state: "active" },
                { name: "walk(2)", state: "waiting" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "2.right", value: "None" }] },
          ],
        },
        {
          title: "walk(2): survives → returns 2",
          body:
            "2 is not in the set, so it returns itself. Its left child 4 is still attached, its right child is now None.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "found", 3: "found", 4: "out" },
              pointers: [{ name: "walk", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2)", state: "active" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "walk returns", value: "2" }] },
          ],
        },
        {
          title: "walk(6): leaf → returns 6",
          body:
            "The right side of the tree starts: 6 has no children and is not deleted, so it returns 6.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active", 5: "active" },
              pointers: [{ name: "walk", index: 5 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(6)", state: "active" },
                { name: "walk(3)", state: "waiting" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(7): leaf → returns 7",
          body: "Same for 7 - no children, not deleted, returns 7.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 5: "visited", 6: "active" },
              pointers: [{ name: "walk", index: 6 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(7)", state: "active" },
                { name: "walk(3)", state: "waiting" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 ∈ {3,5} → deleted",
          body:
            "Both subtrees are done, so now the node itself is checked: 3 is in the delete set.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active", 5: "found", 6: "found" },
              pointers: [{ name: "walk", index: 2 }],
            },
            {
              kind: "hash",
              label: "to_delete",
              entries: [
                { key: "3", value: "in set", state: "found" },
                { key: "5", value: "in set" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(3)", state: "active" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "deleted", value: "True" }] },
          ],
        },
        {
          title: "Rescue both children: forest [6, 7]",
          body:
            "Because 3 is deleted, its surviving children can no longer hang from it. They are appended as new roots: 6 first, then 7.\n\nThis is the whole trick - the children are already fully cleaned, so appending them is safe.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "out", 5: "found", 6: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(3)", state: "active" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "forest", value: "[6, 7]" }] },
          ],
        },
        {
          title: "walk(3) returns None → 1.right = None",
          body:
            "The deleted node returns None, so the parent cuts the link: `1.right = None`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "out" },
              pointers: [{ name: "walk", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(1)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "1.right", value: "None" }] },
          ],
        },
        {
          title: "Root 1 survives → append 1",
          body:
            "Back at the top, `walk(1)` returns 1. The outer `if walk(root)` is true, so 1 is appended: `forest = [6, 7, 1]`.\n\nNote the order - children rescued earlier appear before the root.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "out", 5: "found", 6: "found" },
            },
            { kind: "vars", items: [{ name: "forest", value: "[6, 7, 1]" }] },
          ],
        },
        {
          title: "Return the forest",
          body:
            "Three trees: `[[6], [7], [1, 2, 4]]`. Any order is accepted by the judge - each root just has to head a valid remaining tree.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[6], [7], [1, 2, 4]]",
              sub: "order differs from the example - any order is valid",
            },
          ],
        },
      ],
    },
  ],
};
