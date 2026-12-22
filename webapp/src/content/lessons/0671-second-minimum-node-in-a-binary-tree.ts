import type { Lesson } from "../../lib/types";

export const secondMinimumNode: Lesson = {
  question: 671,
  statement:
    "Given the `root` of a special binary tree, return the second smallest value among all node values - or `-1` if every node has the same value. In a special tree every node has either 0 or 2 children, and a parent's value equals the minimum of its children's values, so the root holds the global minimum.",
  example: {
    input: "root = [2, 2, 5, null, null, 5, 7]",
    output: "5",
    explanation: "The node values are 2, 2, 5, 5 and 7. The distinct values are {2, 5, 7}, so the second minimum is 5.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-and-sort",
      name: "Collect all values + sort",
      tagline: "Walk every node, gather the values, then sort the distinct ones and take index 1.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "def walk(node):",
        "    if node is None: return",
        "    values.append(node.val)",
        "    walk(node.left)",
        "    walk(node.right)",
        "walk(root)",
        "unique = sorted(set(values))",
        "return unique[1] if len(unique) > 1 else -1",
      ],
      code: `def find_second_minimum(root):
    values = []
    def walk(node):
        if node is None:
            return
        values.append(node.val)
        walk(node.left)
        walk(node.right)
    walk(root)
    unique = sorted(set(values))
    return unique[1] if len(unique) > 1 else -1`,
      steps: [
        {
          title: "walk(root): collect every value",
          body:
            "The most literal solution ignores the tree's special structure: visit every node, collect its value, then pick the second smallest distinct one.\n\n`walk(2)` starts at the root. The tree is drawn in its real shape - each child hangs under its parent (L = left child, R = right child).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(2)", args: "root", state: "active" }],
            },
            { kind: "vars", items: [{ name: "values", value: "[]" }] },
          ],
        },
        {
          title: "Append the root: values = [2]",
          body:
            "Every visited node is appended before its children are walked, so the root 2 comes first: `values = [2]`.\n\nThe next line recurses into the left child.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(2)", args: "left child", state: "active" }],
            },
            { kind: "array", label: "values", values: [2], states: { 0: "found" } },
          ],
        },
        {
          title: "Left child 2 → values = [2, 2]",
          body:
            "The left child also holds 2, so it is appended as-is: `[2, 2]`. Duplicates are fine - `set` removes them at the end.\n\nIts two children are missing, so the next calls hit the base case.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2)", args: "left child", state: "active" },
                { name: "walk(2)", args: "root", state: "waiting" },
              ],
            },
            { kind: "array", label: "values", values: [2, 2], states: { 1: "found" } },
          ],
        },
        {
          title: "Missing children return at once",
          body:
            "`if node is None: return` fires for both children of the left 2 - nothing is appended and the frame pops. Control goes back to the root, which now walks its right child.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(None)", state: "returning" },
                { name: "walk(2)", args: "root", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right child 5 is visited",
          body:
            "Back at the root, `walk(node.right)` runs on the node holding 5.\n\nThe right subtree is the only place where a value other than 2 can appear.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R", state: "active" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(5)", args: "right child", state: "active" },
                { name: "walk(2)", args: "root", state: "waiting" },
              ],
            },
            { kind: "array", label: "values", values: [2, 2] },
          ],
        },
        {
          title: "Append 5 → values = [2, 2, 5]",
          body:
            "5 is appended, then the walk descends into its children 5 and 7.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R", state: "visited" },
                { label: "5", parent: 2, side: "L", state: "active" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            { kind: "array", label: "values", values: [2, 2, 5], states: { 2: "found" } },
          ],
        },
        {
          title: "Append 5 and 7 → [2, 2, 5, 5, 7]",
          body:
            "Both children of 5 are leaves: each is appended and returns immediately. The complete list is `[2, 2, 5, 5, 7]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R", state: "visited" },
                { label: "5", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
            },
            {
              kind: "array",
              label: "values",
              values: [2, 2, 5, 5, 7],
              states: { 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "set → {2, 5, 7}, sorted → [2, 5, 7]",
          body:
            "The traversal is over. `set(values)` collapses duplicates to `{2, 5, 7}` and `sorted` orders them: `[2, 5, 7]`.\n\nAll the tree structure did was produce this small list.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "set(values)",
              entries: [
                { key: "2", value: "kept once", state: "muted" },
                { key: "5", value: "kept once", state: "muted" },
                { key: "7", value: "kept once", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "unique (sorted)",
              values: [2, 5, 7],
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "Index 1 is the second minimum",
          body:
            "`len(unique) = 3` is greater than 1, so the guard passes and `unique[1] = 5` is returned.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "unique (sorted)",
              values: [2, 5, 7],
              indexLabels: [0, 1, 2],
              states: { 1: "found" },
              caption: "index 0 is the minimum, index 1 is the second minimum",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "one-pass-min-second",
      name: "One pass: smallest and second smallest",
      tagline: "Keep two slots while walking - every value is either the new smallest, the new second smallest, or ignored.",
      time: "O(n)",
      space: "O(h) call stack",
      pseudocode: [
        "first = second = inf",
        "def walk(node):",
        "    if node is None: return",
        "    v = node.val",
        "    if v < first: first, second = v, first",
        "    elif first < v < second: second = v",
        "    walk(node.left); walk(node.right)",
        "walk(root)",
        "return second if second < inf else -1",
      ],
      code: `def find_second_minimum(root):
    first = second = float("inf")
    def walk(node):
        nonlocal first, second
        if node is None:
            return
        v = node.val
        if v < first:
            first, second = v, first
        elif first < v < second:
            second = v
        walk(node.left)
        walk(node.right)
    walk(root)
    return second if second < float("inf") else -1`,
      steps: [
        {
          title: "Two slots, both ∞",
          body:
            "Track the smallest and second smallest values seen so far: `first` and `second`, both starting at infinity.\n\nEach visited value is compared against them - no list, no sorting.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "first", value: "∞" },
                { name: "second", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Visit 2: 2 < ∞ → shift the slots",
          body:
            "First compute the test: `2 < ∞` is True. So 2 becomes the new `first`, and the old `first` (∞) drops into `second`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "v < first ?", left: "2", op: "<", right: "∞", result: "True" },
            {
              kind: "vars",
              label: "slots after",
              items: [
                { name: "first", value: "2", state: "new" },
                { name: "second", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Left 2: 2 < 2 is false",
          body:
            "The left child is 2 again. `2 < first = 2` is False, so the first branch is skipped.\n\nThe `elif` asks `2 < 2 < ∞` - also False, because 2 is not greater than `first`. Nothing changes.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "v < first ?", left: "2", op: "<", right: "2", result: "False" },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "first", value: "2" },
                { name: "second", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Right 5: 2 < 5 < ∞ → second = 5",
          body:
            "A new value: `5 < 2` is False, but `first < 5 < second` is `2 < 5 < ∞` - True. So `second = 5`.\n\nThis is the only update the example needs.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R", state: "active" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "v < second ?", left: "5", op: "<", right: "∞", result: "True" },
            {
              kind: "vars",
              label: "slots after",
              items: [
                { name: "first", value: "2" },
                { name: "second", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Child 5: 2 < 5 < 5 is false",
          body:
            "The left child of 5 is another 5. `5 < 2` is False and `5 < 5` is False - a duplicate of the current second minimum is ignored, so `second` stays 5.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R", state: "visited" },
                { label: "5", parent: 2, side: "L", state: "active" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "v < second ?", left: "5", op: "<", right: "5", result: "False" },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "first", value: "2" },
                { name: "second", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Child 7: 7 is not below 5",
          body:
            "7 is bigger than `first` but not smaller than `second = 5`, so the `elif` fails again. `second` stays 5.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R", state: "visited" },
                { label: "5", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "calc", label: "v < second ?", left: "7", op: "<", right: "5", result: "False" },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "first", value: "2" },
                { name: "second", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Return second = 5",
          body:
            "The walk is over. `second = 5` is below infinity, so it is returned - the second smallest distinct value.\n\nEvery node was visited exactly once: O(n) time and only two numbers kept.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "5", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "first", value: "2" },
                { name: "second", value: "5", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "pruned-dfs",
      name: "Pruned DFS",
      tagline: "The root is the global minimum, so stop descending as soon as a node is bigger - its whole subtree is too.",
      time: "O(n) worst case",
      space: "O(h)",
      pseudocode: [
        "first, second = root.val, inf",
        "def walk(node):",
        "    if node is None: return",
        "    if node.val > first:",
        "        second = min(second, node.val)   # prune subtree",
        "    else:",
        "        walk(node.left); walk(node.right)",
        "walk(root)",
        "return second if second < inf else -1",
      ],
      code: `def find_second_minimum(root):
    first, second = root.val, float("inf")
    def walk(node):
        nonlocal second
        if node is None:
            return
        if node.val > first:
            second = min(second, node.val)
        else:
            walk(node.left)
            walk(node.right)
    walk(root)
    return second if second < float("inf") else -1`,
      steps: [
        {
          title: "first = root = 2, second = ∞",
          body:
            "In a special tree a parent equals the minimum of its children, so values never decrease on the way down: the root is the global minimum.\n\nThat makes the second minimum simply the smallest value greater than `first = 2`. Start `second` at infinity.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "2" },
                { name: "second", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "walk(2): 2 > 2? No → descend",
          body:
            "For each node, compute `node.val > first`. At the root: `2 > 2` is False, so the `else` branch runs and both children are walked.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "5", parent: 0, side: "R", state: "compare" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "node.val > first ?", left: "2", op: ">", right: "2", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(2)", args: "root", state: "active" }],
            },
          ],
        },
        {
          title: "walk(left 2): also not greater",
          body:
            "The left child is 2: `2 > 2` is False again, so its children would be walked - but both are missing and return immediately.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "node.val > first ?", left: "2", op: ">", right: "2", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2)", args: "left child", state: "active" },
                { name: "walk(2)", args: "root", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(right 5): 5 > 2 is True",
          body:
            "Now the comparison succeeds: `5 > 2` is True. This is the first value that could be the second minimum.\n\nCompute the result before acting on it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R", state: "active" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "node.val > first ?", left: "5", op: ">", right: "2", result: "True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(5)", args: "right child", state: "active" },
                { name: "walk(2)", args: "root", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "True → second = min(∞, 5) = 5; prune",
          body:
            "The True branch runs: `second = min(∞, 5) = 5` - and crucially the `else` branch is skipped, so the children of 5 are never visited.\n\nWhy is that safe? Children are never smaller than their parent, so everything below 5 is at least 5. Nothing there can beat the 5 we just recorded.",
          pseudoLine: 5,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Pruning is the whole point",
            text: "The subtree under 5 holds 5 and 7. Without pruning we would visit both; with it we visit neither.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "5", parent: 2, side: "L", state: "muted" },
                { label: "7", parent: 2, side: "R", state: "muted" },
              ],
              caption: "muted = skipped by pruning",
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "2" },
                { name: "second", value: "5", state: "found" },
                { name: "skipped", value: "5, 7" },
              ],
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "The walk ends with `second = 5 < ∞`, so 5 is returned. The entire subtree under 5 was skipped - the special property turned a full traversal into a guided one.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "5", parent: 2, side: "L", state: "muted" },
                { label: "7", parent: 2, side: "R", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) worst case · O(h) space" },
          ],
        },
      ],
    },
  ],
};
