import type { Lesson } from "../../lib/types";

export const findRootOfNAryTree: Lesson = {
  question: 1506,
  statement:
    "You are given every node of an N-ary tree as a list `tree`, in arbitrary order. Each node has a unique integer value and a list of `children`. Return the root node - the only node that is nobody's child.",
  example: {
    input: "tree = [4, 1, 6, 2, 5, 3]  with edges 1 → [3, 2, 4] and 3 → [5, 6]",
    output: "node 1",
    explanation: "Node 1 never appears in any children list, so it is the root.",
  },
  tags: ["Hash Table", "Tree", "Bit Manipulation", "Depth-First Search"],
  approaches: [
    {
      id: "child-set",
      name: "Collect every child",
      tagline: "Remember each value that appears as a child - the one value never seen is the root.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "children = set()",
        "for node in tree:",
        "    for child in node.children:",
        "        children.add(child.val)",
        "for node in tree:",
        "    if node.val not in children:",
        "        return node",
      ],
      code: `def find_root(tree):
    children = set()
    for node in tree:
        for child in node.children:
            children.add(child.val)
    for node in tree:
        if node.val not in children:
            return node
    return None`,
      steps: [
        {
          title: "Every node, one list",
          body:
            "The input is all six nodes of the tree, shuffled - there are no parent pointers and no root. The one fact we can lean on: **every node except the root is a child of exactly one other node**.\n\nSo collect every value that appears in some `children` list; the value that never appears is the root.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              caption: "six nodes in arbitrary order",
            },
            { kind: "hash", label: "children", entries: [], emptyHint: "nothing collected yet" },
            { kind: "vars", items: [{ name: "nodes", value: "6" }, { name: "edges", value: "5" }] },
          ],
        },
        {
          title: "Node 1 reports [3, 2, 4]",
          body:
            "Scan the list: the node with value 1 has three children - 3, 2 and 4. Add each of those values to the set.\n\nThose three values now have a known parent, so none of them can be the root.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "3", value: "child of 1", state: "new" },
                { key: "2", value: "child of 1", state: "new" },
                { key: "4", value: "child of 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Node 3 adds 5 and 6",
          body:
            "Later in the scan, node 3 reports children 5 and 6, so the set grows to five values: {2, 3, 4, 5, 6}.\n\nAll the other nodes have empty children lists - they contribute nothing.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 5: "active" },
              pointers: [{ name: "node", index: 5 }],
            },
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "3", value: "child of 1", state: "muted" },
                { key: "2", value: "child of 1", state: "muted" },
                { key: "4", value: "child of 1", state: "muted" },
                { key: "5", value: "child of 3", state: "new" },
                { key: "6", value: "child of 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Scan for a missing value",
          body:
            "Now re-scan the nodes and test membership one at a time: 4 → in the set, 1 → **not** in the set.\n\nWe resolve the lookup before acting on it - the set holds exactly {2, 3, 4, 5, 6}.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 0: "visited", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "2", value: "in set", state: "muted" },
                { key: "3", value: "in set", state: "muted" },
                { key: "4", value: "in set", state: "muted" },
                { key: "5", value: "in set", state: "muted" },
                { key: "6", value: "in set", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "1 in children?", value: "False", state: "found" }] },
          ],
        },
        {
          title: "Return node 1",
          body:
            "Node 1 is the only parentless node, so it is the root. Return the node itself - the judge compares nodes, not just their values.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "out", 5: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "node 1",
              sub: "the only node that is nobody's child",
            },
          ],
        },
      ],
    },
    {
      id: "value-sum",
      name: "Value sum",
      tagline: "Add every node value, subtract every child value - what is left is exactly the root's value.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = child_sum = 0",
        "for node in tree:",
        "    total += node.val",
        "    for child in node.children:",
        "        child_sum += child.val",
        "root_val = total - child_sum",
        "for node in tree:",
        "    if node.val == root_val:",
        "        return node",
      ],
      code: `def find_root(tree):
    total = child_sum = 0
    for node in tree:
        total += node.val
        for child in node.children:
            child_sum += child.val
    root_val = total - child_sum
    for node in tree:
        if node.val == root_val:
            return node
    return None`,
      steps: [
        {
          title: "Two totals, zero extra memory",
          body:
            "Instead of a set, keep two numbers. `total` adds every node value once; `child_sum` adds every value that appears as a child.\n\nEach non-root value lands in **both** buckets, so it cancels in `total - child_sum`. The root is the only value counted once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "tree (node values)", values: [4, 1, 6, 2, 5, 3] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "child_sum", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First node: total = 0 + 4",
          body:
            "Node 4 has no children, so only `total` moves: `total = 0 + 4 = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "calc", label: "total += node.val", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4", state: "active" },
                { name: "child_sum", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Node 1: total = 4 + 1 = 5",
          body:
            "The next node is 1, so `total` grows by one: `4 + 1 = 5`.\n\nIts children are handled on the next step - first the node itself.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "calc", label: "total += node.val", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Its children: child_sum = 0 + 3 + 2 + 4",
          body:
            "The inner loop walks `node.children`. For node 1 that is 3, 2 and 4: `child_sum = 0 + 3 + 2 + 4 = 9`.\n\nThe arcs connect node 1 to the three children it contributed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 0: "compare", 1: "active", 3: "compare", 5: "compare" },
              pointers: [{ name: "node", index: 1 }],
              connectors: [
                { from: 1, to: 0, label: "4", tone: "amber" },
                { from: 1, to: 3, label: "2", tone: "amber" },
                { from: 1, to: 5, label: "3", tone: "amber" },
              ],
            },
            {
              kind: "calc",
              label: "child_sum += child.val",
              left: "0",
              op: "+",
              right: "(3 + 2 + 4)",
              result: "9",
            },
          ],
        },
        {
          title: "Nodes 6, 2, 5: total = 5 + 6 + 2 + 5",
          body:
            "These three nodes have no children, so only `total` changes: `5 + 6 + 2 + 5 = 18`.\n\n`child_sum` is still 9.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active", 4: "active" },
            },
            { kind: "calc", label: "total += node.val", left: "5", op: "+", right: "(6 + 2 + 5)", result: "18" },
          ],
        },
        {
          title: "Last node: total = 18 + 3 = 21",
          body:
            "Node 3 closes the outer loop: `total = 18 + 3 = 21`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "node", index: 5 }],
            },
            { kind: "calc", label: "total += node.val", left: "18", op: "+", right: "3", result: "21" },
          ],
        },
        {
          title: "Its children: child_sum = 9 + 5 + 6",
          body:
            "Node 3 contributes children 5 and 6: `child_sum = 9 + 5 + 6 = 20`.\n\nNow both totals are complete: `total = 21`, `child_sum = 20`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 0: "compare", 1: "compare", 4: "compare", 5: "active" },
              pointers: [{ name: "node", index: 5 }],
              connectors: [
                { from: 5, to: 4, label: "5", tone: "amber" },
                { from: 5, to: 2, label: "6", tone: "amber" },
              ],
            },
            { kind: "calc", label: "child_sum += child.val", left: "9", op: "+", right: "(5 + 6)", result: "20" },
          ],
        },
        {
          title: "root_val = 21 - 20 = 1",
          body:
            "Every non-root value was added twice, so it vanished in the difference. Subtract: `21 - 20 = 1` - the root's value.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "root_val = total - child_sum", left: "21", op: "−", right: "20", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "root_val", value: "1", state: "found" },
                { name: "total", value: "21" },
                { name: "child_sum", value: "20" },
              ],
            },
          ],
        },
        {
          title: "Find the node with value 1",
          body:
            "`root_val` is just a number - walk the list once more and return the node that carries it. 4 ≠ 1, then 1 = 1 → return.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "out", 5: "out" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "answer",
              label: "return",
              value: "node 1",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "xor-trick",
      name: "XOR",
      tagline: "XOR every node and every child: duplicate values cancel to 0, leaving only the root's value.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "root = 0",
        "for node in tree:",
        "    root ^= node.val",
        "    for child in node.children:",
        "        root ^= child.val",
        "for node in tree:",
        "    if node.val == root:",
        "        return node",
      ],
      code: `def find_root(tree):
    root = 0
    for node in tree:
        root ^= node.val
        for child in node.children:
            root ^= child.val
    for node in tree:
        if node.val == root:
            return node
    return None`,
      steps: [
        {
          title: "XOR undoes itself",
          body:
            "`a ^ a = 0` and `a ^ 0 = a` - a value XORed twice disappears, and the order never matters. Here every non-root value appears exactly twice (once as a node, once as a child), while the root appears once.\n\nSo XOR **everything** into one accumulator; only the root survives.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "^",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "a value cancels its twin",
            },
            { kind: "vars", items: [{ name: "root", value: "0" }] },
          ],
        },
        {
          title: "Fold in all node values",
          body:
            "Take the six node values in list order: `4 ^ 1 ^ 6 ^ 2 ^ 5 ^ 3 = 7`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" },
            },
            { kind: "vars", items: [{ name: "root", value: "4 ^ 1 ^ 6 ^ 2 ^ 5 ^ 3 = 7" }] },
          ],
        },
        {
          title: "Fold in all child values",
          body:
            "Now the children: 3, 2, 4 from node 1 and 5, 6 from node 3. XOR them: `3 ^ 2 ^ 4 ^ 5 ^ 6 = 6`.\n\nThe accumulator becomes `7 ^ 6`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "3", value: "child of 1" },
                { key: "2", value: "child of 1" },
                { key: "4", value: "child of 1" },
                { key: "5", value: "child of 3" },
                { key: "6", value: "child of 3" },
              ],
            },
            { kind: "vars", items: [{ name: "root", value: "7 ^ 6" }] },
          ],
        },
        {
          title: "Pairs cancel → root = 1",
          body:
            "Every value except 1 was XORed twice: 3, 2, 4, 5 and 6 each appear once as a node and once as a child, so their pairs all collapse to 0.\n\nOnly 1 is left: `7 ^ 6 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "appearances",
              entries: [
                { key: "1", value: "node only → survives", state: "found" },
                { key: "2", value: "node + child → 0", state: "muted" },
                { key: "3", value: "node + child → 0", state: "muted" },
                { key: "4", value: "node + child → 0", state: "muted" },
                { key: "5", value: "node + child → 0", state: "muted" },
                { key: "6", value: "node + child → 0", state: "muted" },
              ],
            },
            { kind: "calc", left: "7", op: "^", right: "6", result: "1", verdict: "match", verdictText: "the surviving value" },
          ],
        },
        {
          title: "Return the matching node",
          body:
            "The accumulator is a value, not a node - walk the list once more and return the node whose value is 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (node values)",
              values: [4, 1, 6, 2, 5, 3],
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "out", 5: "out" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "answer",
              label: "return",
              value: "node 1",
              sub: "root value 1, found in one pass",
            },
          ],
        },
      ],
    },
  ],
};
