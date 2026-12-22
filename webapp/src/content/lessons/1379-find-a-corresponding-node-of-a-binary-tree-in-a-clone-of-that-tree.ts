import type { Lesson } from "../../lib/types";

export const findCorrespondingNodeInClone: Lesson = {
  question: 1379,
  statement:
    "You are given two binary trees, `original` and `cloned`, and a node `target` that exists in `original`. `cloned` is an exact copy of `original`. Return a reference to the node in `cloned` that corresponds to `target`.",
  example: {
    input: "tree = [7, 4, 3, null, null, 6, 19], target = 3",
    output: "3 (the corresponding node in the cloned tree)",
    explanation:
      "The target is the right child of the root. The cloned tree has the same shape, so the matching node is also the right child of the root - same value 3, but a different object.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-pairs",
      name: "Collect pairs, then scan",
      tagline: "Walk both trees fully, record every (original, cloned) pair, then look the target up in the list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "pairs = []",
        "def collect(o, c):",
        "    if o is None: return",
        "    pairs.append((o, c))",
        "    collect(o.left, c.left)",
        "    collect(o.right, c.right)",
        "collect(original, cloned)",
        "for o, c in pairs:",
        "    if o is target:",
        "        return c",
      ],
      code: `def get_target_copy(original, cloned, target):
    pairs = []
    def collect(o, c):
        if o is None:
            return
        pairs.append((o, c))
        collect(o.left, c.left)
        collect(o.right, c.right)
    collect(original, cloned)
    for o, c in pairs:
        if o is target:
            return c`,
      steps: [
        {
          title: "One parallel walk collects pairs",
          body:
            "Because `cloned` is an exact copy of `original`, the two trees share one shape: the same left/right moves reach corresponding nodes. So walk them **together** and record each pair `(original node, cloned node)`.\n\nThe list starts empty and the walk starts at the roots: `collect(7, 7′)` - the prime marks a node of the cloned tree: same value, different object.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right); a dot marks a missing node",
            },
            { kind: "hash", label: "pairs (original → cloned)", entries: [], emptyHint: "nothing collected yet" },
          ],
        },
        {
          title: "Visit 7: record (7, 7′)",
          body:
            "The first call sees the root: append the pair, then recurse left. The clone pointer always moves exactly like the original one.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "active" },
              connectors: [{ from: 0, to: 1 }],
            },
            {
              kind: "hash",
              label: "pairs (original → cloned)",
              entries: [{ key: "7", value: "7′", state: "new" }],
            },
            { kind: "vars", items: [{ name: "pairs", value: "1" }] },
          ],
        },
        {
          title: "Visit 4: record (4, 4′)",
          body:
            "Following the left edge, the next pair is `(4, 4′)`. Node 4 is a leaf, so its own left and right calls hit `None` and return immediately - the recursion climbs back to 7.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "visited", 1: "active" },
              connectors: [{ from: 0, to: 1 }],
            },
            {
              kind: "hash",
              label: "pairs (original → cloned)",
              entries: [
                { key: "7", value: "7′" },
                { key: "4", value: "4′", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "2" }] },
          ],
        },
        {
          title: "Visit 3: record (3, 3′)",
          body:
            "Back at 7, the right edge is explored: append `(3, 3′)`. This node is the target, but the collection phase does not know that yet - it just keeps walking.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "visited", 1: "visited", 2: "active" },
              connectors: [{ from: 0, to: 2 }],
            },
            {
              kind: "hash",
              label: "pairs (original → cloned)",
              entries: [
                { key: "7", value: "7′" },
                { key: "4", value: "4′" },
                { key: "3", value: "3′", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "3" }] },
          ],
        },
        {
          title: "Visit 6: record (6, 6′)",
          body:
            "Descend into 3's left child: pair `(6, 6′)`. A leaf again, so the call returns right away.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "visited", 1: "visited", 2: "visited", 5: "active" },
              connectors: [{ from: 2, to: 5 }],
            },
            {
              kind: "hash",
              label: "pairs (original → cloned)",
              entries: [
                { key: "7", value: "7′" },
                { key: "4", value: "4′" },
                { key: "3", value: "3′" },
                { key: "6", value: "6′", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "4" }] },
          ],
        },
        {
          title: "Visit 19: collection complete",
          body:
            "The last node is 3's right child: `(19, 19′)`. All five nodes are recorded - the walking part is done, and only the linear scan remains.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "visited", 1: "visited", 2: "visited", 5: "visited", 6: "active" },
              connectors: [{ from: 2, to: 6 }],
            },
            {
              kind: "hash",
              label: "pairs (original → cloned)",
              entries: [
                { key: "7", value: "7′" },
                { key: "4", value: "4′" },
                { key: "3", value: "3′" },
                { key: "6", value: "6′" },
                { key: "19", value: "19′", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "5" }] },
          ],
        },
        {
          title: "Scan pair (7, 7′): not target",
          body:
            "Now the second loop asks, pair by pair: is the **original** node the target? First pair: `7 is 3` → False.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "pairs (original → cloned)",
              entries: [
                { key: "7", value: "7′", state: "active" },
                { key: "4", value: "4′", state: "muted" },
                { key: "3", value: "3′", state: "muted" },
                { key: "6", value: "6′", state: "muted" },
                { key: "19", value: "19′", state: "muted" },
              ],
            },
            { kind: "calc", left: "7", op: "is", right: "target = 3", result: "False" },
          ],
        },
        {
          title: "Scan pair (4, 4′): not target",
          body:
            "Second pair: `4 is 3` → False as well. Keep going.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "pairs (original → cloned)",
              entries: [
                { key: "7", value: "7′", state: "muted" },
                { key: "4", value: "4′", state: "active" },
                { key: "3", value: "3′", state: "muted" },
                { key: "6", value: "6′", state: "muted" },
                { key: "19", value: "19′", state: "muted" },
              ],
            },
            { kind: "calc", left: "4", op: "is", right: "target = 3", result: "False" },
          ],
        },
        {
          title: "Scan pair (3, 3′): match → return 3′",
          body:
            "Third pair: `3 is 3` → True. Return the cloned node from that pair: `3′`.\n\nCorrect - but the whole tree was walked before anything was returned.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "No early exit",
            text: "The collection phase visits every node even when the target is the root. The next approaches fix exactly that.",
          },
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "visited", 1: "visited", 2: "found", 5: "visited", 6: "visited" },
              connectors: [{ from: 0, to: 2 }],
            },
            {
              kind: "hash",
              label: "pairs (original → cloned)",
              entries: [
                { key: "7", value: "7′", state: "muted" },
                { key: "4", value: "4′", state: "muted" },
                { key: "3", value: "3′", state: "found" },
                { key: "6", value: "6′", state: "muted" },
                { key: "19", value: "19′", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "3′", sub: "the cloned node matching target 3" },
          ],
        },
      ],
    },
    {
      id: "two-stacks",
      name: "Two stacks in lockstep",
      tagline: "Iterative preorder: pop matching nodes from both trees at once and stop the moment the original is the target.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "stack = [(original, cloned)]",
        "while stack:",
        "    o, c = stack.pop()",
        "    if o is target:",
        "        return c",
        "    if o.right: push (o.right, c.right)",
        "    if o.left:  push (o.left, c.left)",
      ],
      code: `def get_target_copy(original, cloned, target):
    stack = [(original, cloned)]
    while stack:
        o, c = stack.pop()
        if o is target:
            return c
        if o.right:
            stack.append((o.right, c.right))
        if o.left:
            stack.append((o.left, c.left))`,
      steps: [
        {
          title: "Stack of paired nodes",
          body:
            "Recursion can be replaced by an explicit stack that stores **pairs** of corresponding nodes. Popping a pair gives one original node and its clone at the same time.\n\nStart with just the roots: `[(7, 7′)]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(7, 7′)" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right)",
            },
          ],
        },
        {
          title: "Pop (7, 7′)",
          body:
            "Take the top pair off the stack: `o = 7`, `c = 7′`. The stack is empty for now - the children are pushed in the next steps.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "o", value: "7" },
                { name: "c", value: "7′" },
              ],
            },
          ],
        },
        {
          title: "7 is not the target",
          body:
            "Compare before pushing anything: `7 is 3` → False, so keep searching.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "compare" },
              connectors: [{ from: 0, to: 2 }],
            },
            { kind: "calc", left: "7", op: "is", right: "target = 3", result: "False" },
          ],
        },
        {
          title: "Push the right child: (3, 3′)",
          body:
            "Right exists, so push the matching pair `(3, 3′)`. Stacks are LIFO, so whatever is pushed later is explored first.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(3, 3′)" }], topLabel: "top" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "visited", 2: "active" },
              connectors: [{ from: 0, to: 2 }],
            },
          ],
        },
        {
          title: "Push the left child: (4, 4′)",
          body:
            "Left is pushed second, so `(4, 4′)` lands on top - the left subtree is explored first, exactly like a recursive preorder.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(3, 3′)" }, { value: "(4, 4′)" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "visited", 1: "active", 2: "visited" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
              ],
            },
          ],
        },
        {
          title: "Pop (4, 4′)",
          body:
            "The top pair is 4 and its clone. 4 is a leaf, so after the comparison nothing will be pushed and the stack shrinks back to `[(3, 3′)]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(3, 3′)" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "o", value: "4" },
                { name: "c", value: "4′" },
              ],
            },
          ],
        },
        {
          title: "4 is not the target · leaf",
          body:
            "`4 is 3` → False. Both children are `None`, so no pairs are pushed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "visited", 1: "compare", 2: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
              ],
            },
            { kind: "calc", left: "4", op: "is", right: "target = 3", result: "False" },
          ],
        },
        {
          title: "Pop (3, 3′)",
          body:
            "Next pop: `o = 3`, `c = 3′`. This is the node we have been looking for.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "o", value: "3" }, { name: "c", value: "3′" }] },
          ],
        },
        {
          title: "3 is the target → return 3′",
          body:
            "`3 is 3` → True. Return the clone stored beside it in the same pair: `3′`.\n\nOnly nodes up to the target in preorder were popped - the right subtree of 3 was never touched.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "visited", 1: "visited", 2: "found", 5: "out", 6: "out" },
              connectors: [{ from: 0, to: 2 }],
            },
            { kind: "calc", left: "3", op: "is", right: "target = 3", result: "True", verdict: "match" },
            { kind: "answer", label: "return", value: "3′", sub: "the cloned node matching target 3" },
          ],
        },
      ],
    },
    {
      id: "recursive-early-exit",
      name: "Recursive lockstep with early exit",
      tagline: "Same parallel walk, but return the clone the instant the original node is the target.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if node is None: return None",
        "if node is target: return clone",
        "found = search(node.left, clone.left)",
        "if found is not None: return found",
        "return search(node.right, clone.right)",
      ],
      code: `def get_target_copy(original, cloned, target):
    if original is None:
        return None
    if original is target:
        return cloned
    found = get_target_copy(original.left, cloned.left, target)
    if found is not None:
        return found
    return get_target_copy(original.right, cloned.right, target)`,
      steps: [
        {
          title: "Call get(7, 7′)",
          body:
            "The recursive helper walks both trees as a pair. Three rules: a missing node returns `None`, the target returns its clone immediately, otherwise try left first and only fall back to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "get(7, 7′)", args: "target = 3", state: "active" }],
            },
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right)",
            },
          ],
        },
        {
          title: "7 is not target → go left",
          body:
            "The base cases do not fire, so line 6 calls the left child: `get(4, 4′)`. The frame for 7 stays on the stack, waiting for a result.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "get(4, 4′)", state: "active" },
                { name: "get(7, 7′)", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "visited", 1: "active" },
              connectors: [{ from: 0, to: 1 }],
            },
          ],
        },
        {
          title: "4 is a leaf → returns None",
          body:
            "For 4, both children are `None`: each call hits the base case and returns `None`, so `found` stays `None` and `get(4, 4′)` returns `None` to its parent.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "get(4, 4′)", args: "left = None · right = None", state: "returning" },
                { name: "get(7, 7′)", args: "found = ?", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "found", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "found is None → try right: get(3, 3′)",
          body:
            "Back in `get(7, 7′)`: `found is None`, so the early return is skipped and the right subtree is tried. This is the key difference from the full walk - a non-matching left side does not stop us, but a **matching** one would.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "get(3, 3′)", state: "active" },
                { name: "get(7, 7′)", args: "found = None", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "visited", 1: "visited", 2: "active" },
              connectors: [{ from: 0, to: 2 }],
            },
          ],
        },
        {
          title: "3 is target → return 3′",
          body:
            "`get(3, 3′)` checks `3 is target` → True and returns the clone immediately. No child of 3 is ever visited.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "get(3, 3′)", args: "returns 3′", state: "returning" },
                { name: "get(7, 7′)", args: "waiting for right", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "tree (level order)",
              values: [7, 4, 3, "·", "·", 6, 19],
              states: { 0: "visited", 1: "visited", 2: "found", 5: "out", 6: "out" },
              connectors: [{ from: 0, to: 2 }],
            },
            { kind: "calc", left: "3", op: "is", right: "target = 3", result: "True", verdict: "match" },
          ],
        },
        {
          title: "7 receives 3′ and returns it",
          body:
            "`found = 3′` is not `None`, so `get(7, 7′)` returns it too. The answer bubbles up unchanged - worst case O(n), but subtrees after the target are never touched.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "get(7, 7′)", args: "found = 3′ → return", state: "done" }],
            },
            { kind: "answer", label: "return", value: "3′", sub: "O(n) worst case · O(h) space · stops early" },
          ],
        },
      ],
    },
  ],
};
