import type { CellState, Lesson, TreeNodeSpec } from "../../lib/types";

/** Canonical complete tree: root = [1, 2, 3, 4, 5, 6]. */
const completeTree: (string | number)[] = [1, 2, 3, 4, 5, 6];

/** The same shape with a hole: root = [1, 2, 3, 4, 5, null, 7]. */
const holeTree: (string | number)[] = [1, 2, 3, 4, 5, "·", 7];

/** Build tree nodes from a level-order array, skipping the missing slots. */
const treeNodes = (values: (string | number)[]) => {
  const missing = (value: string | number) => value === "·" || value === "null";
  const nodes: TreeNodeSpec[] = [];
  const nodeOf: number[] = [];
  values.forEach((value, i) => {
    nodeOf[i] = missing(value) ? -1 : nodes.length;
    if (!missing(value)) nodes.push({ label: String(value) });
  });
  const queue: number[] = nodes.length ? [0] : [];
  let slot = 1;
  while (queue.length && slot < values.length) {
    const parent = queue.shift() as number;
    for (const side of ["L", "R"] as const) {
      if (slot >= values.length) break;
      const child = nodeOf[slot++];
      if (child >= 0) {
        nodes[child] = { ...nodes[child], parent, side };
        queue.push(child);
      }
    }
  }
  return { nodes, nodeOf };
};

const treeVisual = (values: (string | number)[], states: Record<number, CellState>) => {
  const { nodes, nodeOf } = treeNodes(values);
  for (const [slot, state] of Object.entries(states)) {
    const node = nodeOf[Number(slot)];
    if (node != null && node >= 0) nodes[node].state = state;
  }
  return { kind: "tree" as const, label: "the tree", nodes };
};

export const checkCompleteness: Lesson = {
  question: 958,
  statement:
    "Given the `root` of a binary tree, return `true` if it is a **complete** binary tree. In a complete tree every level except possibly the last is filled, and all nodes of the last level are as far left as possible.",
  example: {
    input: "root = [1, 2, 3, 4, 5, 6]",
    output: "true",
    explanation:
      "Levels 0 and 1 are full (1 | 2 3) and the last level holds 4, 5, 6 packed to the left.",
  },
  tags: ["Tree", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "level-order-gaps",
      name: "Level order, then check gaps",
      tagline: "Write the tree out in level order, trim the trailing nulls, and look for a hole in the middle.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "order, q = [], deque([root])",
        "while q:",
        "    node = q.popleft()          # front of the queue",
        "    order.append(node)",
        "    if node is not None:",
        "        q.append(node.left)",
        "        q.append(node.right)",
        "while order and order[-1] is None:",
        "    order.pop()                 # drop trailing nulls",
        "return None not in order",
      ],
      code: `from collections import deque

def is_complete_tree(root):
    order, q = [], deque([root])
    while q:
        node = q.popleft()
        order.append(node)
        if node is not None:
            q.append(node.left)
            q.append(node.right)
    while order and order[-1] is None:
        order.pop()
    return None not in order`,
      steps: [
        {
          title: "Queue starts with the root",
          body:
            "A complete tree is exactly a level-order list with no holes: once a missing node appears, no real node may follow.\n\nThe plan is to write the tree out in level order - nulls included - and then inspect the list. `order` collects what is popped; the queue starts with the root.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            treeVisual(completeTree, { 0: "active" }),
            { kind: "frames", label: "queue (front first)", frames: [{ name: "1", state: "active" }] },
            { kind: "vars", items: [{ name: "order", value: "[]" }] },
          ],
        },
        {
          title: "Pop 1 → record it, push 2 and 3",
          body:
            "1 leaves the queue. It is not None, so it is appended to `order` and both children are enqueued - even a missing child would be pushed, because the null is exactly what marks where the tree ends.\n\nQueue afterwards: `2, 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            treeVisual(completeTree, { 0: "visited", 1: "active", 2: "active" }),
            { kind: "frames", label: "queue (front first)", frames: [{ name: "2" }, { name: "3" }] },
            { kind: "array", label: "order", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Pop 2 and 3 → 4, 5, 6, null enter",
          body:
            "2 pushes 4 and 5; then 3 pushes 6 and a null (its missing right child). The first null is now in the queue - everything popped after it must be null as well.\n\n`order = [1, 2, 3]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            treeVisual(completeTree, {
              0: "visited",
              1: "visited",
              2: "visited",
              3: "active",
              4: "active",
              5: "active",
            }),
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "4" }, { name: "5" }, { name: "6" }, { name: "null", state: "active" }],
            },
            { kind: "array", label: "order", values: [1, 2, 3], states: { 2: "found" } },
          ],
        },
        {
          title: "Leaves pop, the nulls drain",
          body:
            "4, 5 and 6 each record themselves and push two nulls; then every null is popped and appended too. The queue ends empty and `order` is the full level order: six real nodes followed by seven nulls.\n\nNow the list can be checked for holes.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            treeVisual(completeTree, {
              0: "visited",
              1: "visited",
              2: "visited",
              3: "found",
              4: "found",
              5: "found",
            }),
            { kind: "frames", label: "queue (front first)", frames: [] },
            {
              kind: "array",
              label: "order",
              values: [1, 2, 3, 4, 5, 6, "·", "·", "·", "·", "·", "·", "·"],
              states: { 6: "muted", 7: "muted", 8: "muted", 9: "muted", 10: "muted", 11: "muted", 12: "muted" },
              caption: "· = None",
            },
          ],
        },
        {
          title: "Trim the trailing nulls",
          body:
            "The nulls at the end are legal - they are the missing children below the last level. Drop them from the back until a real node is last: `order = [1, 2, 3, 4, 5, 6]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "order (trimmed)",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
          ],
        },
        {
          title: "No null in the middle → True",
          body:
            "The final test: `None not in order` → there is no hole between real nodes → the tree is complete. Return `True`.",
          pseudoLine: 10,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "The counter-example",
            text: "For [1, 2, 3, 4, 5, null, 7] the trimmed list keeps the null at index 5 because 7 follows it - so `None not in order` is False.",
          },
          visual: [
            {
              kind: "array",
              label: "order (trimmed)",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "no hole in the level order" },
          ],
        },
      ],
    },
    {
      id: "count-and-index",
      name: "Count nodes + heap index",
      tagline: "Number the nodes like a heap - root 0, children 2i+1 and 2i+2. In a complete tree every index stays below the node count.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "total = number of nodes",
        "check(node, i):                 # i = heap index, root is 0",
        "    if node is None:",
        "        return True             # empty slot: nothing to violate",
        "    if i >= total:",
        "        return False            # index past the last slot → a hole before it",
        "    return check(node.left, 2*i+1) and check(node.right, 2*i+2)",
        "return check(root, 0)",
      ],
      code: `def is_complete_tree(root):
    def count(node):
        if not node:
            return 0
        return 1 + count(node.left) + count(node.right)

    total = count(root)

    def check(node, i):
        if not node:
            return True
        if i >= total:
            return False
        return check(node.left, 2*i + 1) and check(node.right, 2*i + 2)

    return check(root, 0)`,
      steps: [
        {
          title: "Count the nodes: total = 6",
          body:
            "The heap numbering only means something relative to the size: a complete tree with 6 nodes must occupy exactly slots 0..5.\n\nThis example [1, 2, 3, 4, 5, null, 7] has six real nodes - the null is not counted - so `total = 6`.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            treeVisual(holeTree, {
              0: "visited",
              1: "visited",
              2: "visited",
              3: "visited",
              4: "visited",
              5: "muted",
              6: "visited",
            }),
            { kind: "vars", items: [{ name: "total", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Start check(root, 0)",
          body:
            "The root gets heap index 0. Its children become 1 and 2, theirs 3, 4, 5, 6 - the same numbering an array-based heap uses.\n\nThe recursion now visits every node and compares its slot with `total`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            treeVisual(holeTree, { 0: "active" }),
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "total", value: "6" }] },
          ],
        },
        {
          title: "Slot 0: 0 >= 6?",
          body:
            "Before descending, test whether the slot is past the end. Compute `0 >= 6` → false, so slot 0 is a real slot and node 1 may keep it.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            treeVisual(holeTree, { 0: "compare" }),
            { kind: "calc", label: "slot check", left: "0", op: ">=", right: "6", result: "False" },
          ],
        },
        {
          title: "Children of 0 → slots 1 and 2",
          body:
            "The left child is checked with `2*0 + 1 = 1`, the right child with `2*0 + 2 = 2`. Both are below 6, so both nodes sit in valid slots.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            treeVisual(holeTree, { 0: "visited", 1: "active", 2: "active" }),
            { kind: "calc", label: "left index", left: "2*0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "right index", left: "2*0", op: "+", right: "2", result: "2" },
            {
              kind: "hash",
              label: "slot check",
              entries: [
                { key: "slot 1", value: "1 < 6 → ok" },
                { key: "slot 2", value: "2 < 6 → ok" },
              ],
            },
          ],
        },
        {
          title: "Children of 1 → slots 3 and 4",
          body:
            "From `i = 1`: `2*1 + 1 = 3` for node 4 and `2*1 + 2 = 4` for node 5. Still comfortably inside 0..5.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            treeVisual(holeTree, { 1: "visited", 3: "active", 4: "active" }),
            { kind: "calc", label: "left index", left: "2*1", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "right index", left: "2*1", op: "+", right: "2", result: "4" },
            {
              kind: "hash",
              label: "slot check",
              entries: [
                { key: "slot 3", value: "3 < 6 → ok" },
                { key: "slot 4", value: "4 < 6 → ok" },
              ],
            },
          ],
        },
        {
          title: "Children of 2 → slots 5 and 6",
          body:
            "From `i = 2`: the left child is missing, so `check(None, 2*2 + 1 = 5)` returns True at once - an empty slot never violates anything. The right child is node 7 at `2*2 + 2 = 6`.\n\nSlot 5 is the last valid slot; slot 6 is one past it.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            treeVisual(holeTree, { 2: "visited", 5: "active", 6: "active" }),
            { kind: "calc", label: "left index", left: "2*2", op: "+", right: "1", result: "5" },
            { kind: "calc", label: "right index", left: "2*2", op: "+", right: "2", result: "6" },
            {
              kind: "hash",
              label: "slot check",
              entries: [
                { key: "slot 5", value: "None → True at once", state: "muted" },
                { key: "slot 6", value: "node 7 → 6 >= 6 → outside", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Slot 6: 6 >= 6 → True",
          body:
            "Now the test fires for node 7: `i >= total` is `6 >= 6` → true. Valid slots are 0..5, so there is no room for a node at 6 - a hole at slot 5 was skipped over.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            treeVisual(holeTree, { 6: "compare" }),
            {
              kind: "calc",
              label: "slot check",
              left: "6",
              op: ">=",
              right: "6",
              result: "True",
              verdict: "too-big",
              verdictText: "slots only go up to total − 1 = 5",
            },
          ],
        },
        {
          title: "Return False",
          body:
            "The condition is true, so `check(7, 6)` returns False and the whole answer is False.\n\nThe counting traversal is O(n) and the check touches each node once - O(n) time, O(h) recursion.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            treeVisual(holeTree, { 5: "out", 6: "compare" }),
            { kind: "answer", label: "return", value: "False", sub: "slot 5 is empty while slot 6 holds 7" },
          ],
        },
      ],
    },
    {
      id: "bfs-end-flag",
      name: "BFS with an end flag",
      tagline: "Once a null leaves the queue, nothing real may follow. One pass, early exit.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "q = deque([root])",
        "end = False",
        "while q:",
        "    node = q.popleft()",
        "    if node is None:",
        "        end = True",
        "        continue",
        "    if end:",
        "        return False",
        "    q.append(node.left)",
        "    q.append(node.right)",
        "return True",
      ],
      code: `from collections import deque

def is_complete_tree(root):
    q = deque([root])
    end = False
    while q:
        node = q.popleft()
        if node is None:
            end = True
            continue
        if end:
            return False
        q.append(node.left)
        q.append(node.right)
    return True`,
      steps: [
        {
          title: "One queue, one flag",
          body:
            "Breadth-first order has a simple shape for a complete tree: all real nodes come first, then all the nulls. So keep a flag `end` that flips the first time a null is popped.\n\nInvariant: before `end`, every popped node is real; after it, every popped node must be null.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            treeVisual(completeTree, { 0: "active" }),
            { kind: "frames", label: "queue (front first)", frames: [{ name: "1", state: "active" }] },
            { kind: "vars", items: [{ name: "end", value: "False" }] },
          ],
        },
        {
          title: "Pop 1 → push 2, 3",
          body: "1 is real and `end` is still False, so its two children join the queue.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            treeVisual(completeTree, { 0: "visited", 1: "active", 2: "active" }),
            { kind: "frames", label: "queue (front first)", frames: [{ name: "2" }, { name: "3" }] },
            { kind: "vars", items: [{ name: "end", value: "False" }] },
          ],
        },
        {
          title: "Pop 2, 3 → 4, 5, 6, null",
          body:
            "Both nodes are real, so all four children are pushed: 4, 5, 6 and the null right child of 3.\n\nThe null enters the queue, but `end` stays False until it is actually popped.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            treeVisual(completeTree, {
              1: "visited",
              2: "visited",
              3: "active",
              4: "active",
              5: "active",
            }),
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "4" }, { name: "5" }, { name: "6" }, { name: "null" }],
            },
            { kind: "vars", items: [{ name: "end", value: "False" }] },
          ],
        },
        {
          title: "Pop 4, 5, 6 → seven nulls",
          body:
            "The leaves are real too, so they also push their null children. The queue now holds seven nulls - nothing real is left.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            treeVisual(completeTree, { 3: "visited", 4: "visited", 5: "visited" }),
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "null", args: "× 7", state: "done" }],
            },
            { kind: "vars", items: [{ name: "end", value: "False" }] },
          ],
        },
        {
          title: "First null → end = True",
          body:
            "Pop a null: the `if node is None` branch sets `end = True` and continues. From this moment on, a real node would prove a hole.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "queue (front first)",
              frames: [{ name: "null", args: "× 6 left", state: "done" }],
            },
            { kind: "vars", items: [{ name: "end", value: "True", state: "active" }] },
          ],
        },
        {
          title: "A 7 here would fail",
          body:
            "In [1, 2, 3, 4, 5, null, 7] the queue delivers the null of node 3 before node 7. When 7 is popped, `end` is already True - and `if end: return False` fires.\n\nThat is the entire check: no real node may follow a null.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            treeVisual(holeTree, { 6: "compare", 5: "out" }),
            {
              kind: "vars",
              items: [
                { name: "end", value: "True" },
                { name: "node", value: "7" },
                { name: "decision", value: "return False", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Queue empty → True",
          body:
            "In the complete tree every remaining pop is null, so the loop just drains. The queue ends empty and no real node appeared after `end` - return True.\n\nEach node enters and leaves the queue once: O(n) time, O(w) space for the widest level.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            treeVisual(completeTree, {
              0: "found",
              1: "found",
              2: "found",
              3: "found",
              4: "found",
              5: "found",
            }),
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(w) space" },
          ],
        },
      ],
    },
  ],
};
