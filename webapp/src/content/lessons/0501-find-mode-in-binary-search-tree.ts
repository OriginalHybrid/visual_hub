import type { Lesson } from "../../lib/types";

export const findModeInBST: Lesson = {
  question: 501,
  statement:
    "Given the `root` of a binary search tree (BST) that may contain duplicate values, return all the mode(s) - the most frequently occurring value(s). If more than one value has the maximum frequency, return all of them, in any order.",
  example: {
    input: "root = [1, null, 2, 2]",
    output: "[2]",
    explanation:
      "Level order: root 1, no left child, right child 2, and that 2 has a left child 2. Inorder reads 1, 2, 2 - the value 1 appears once and 2 appears twice, so 2 is the only mode.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree"],
  approaches: [
    {
      id: "counter",
      name: "Traverse + counter",
      tagline: "Walk every node, tally values in a dictionary, then keep the keys with the biggest tally.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "freq = {}",
        "def walk(node):",
        "    if not node:",
        "        return",
        "    freq[node.val] = freq.get(node.val, 0) + 1",
        "    walk(node.left)",
        "    walk(node.right)",
        "walk(root)",
        "best = max(freq.values())",
        "return [v for v in freq if freq[v] == best]",
      ],
      code: `def find_mode(root):
    freq = {}
    def walk(node):
        if not node:
            return
        freq[node.val] = freq.get(node.val, 0) + 1
        walk(node.left)
        walk(node.right)
    walk(root)
    best = max(freq.values())
    return [v for v in freq if freq[v] == best]`,
      steps: [
        {
          title: "Start: walk(1)",
          body:
            "The tree is given in level order: `[1, null, 2, 2]` means root 1, no left child, right child 2, and that 2 has a left child 2.\n\nThe most literal plan: visit every node, tally each value in a dictionary, then keep the values with the highest tally. Call `walk(1)`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 2],
              states: { 0: "active" },
              caption: "index 0 = 1 (root) · index 2 = 2 (1's right) · index 3 = 2 (2's left)",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "walk(1)", args: "node = 1", state: "active" }] },
            { kind: "hash", label: "freq", entries: [], emptyHint: "nothing counted yet" },
          ],
        },
        {
          title: "1 is not None → count it",
          body:
            "`if not node` is false, so the call continues. Compute the new tally for 1 - it is missing from `freq`, so `freq.get(1, 0) + 1 = 0 + 1 = 1`.\n\nOnly after computing do we store it: `freq[1] = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 0: "active" } },
            { kind: "frames", label: "call stack", frames: [{ name: "walk(1)", args: "count 1", state: "active" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1", state: "new" }] },
            { kind: "calc", label: "freq.get(1, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "1.left is None → return",
          body:
            "The next line recurses left, but 1 has no left child. The base case fires: `if not node` → return, and nothing is counted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(None)", args: "1.left", state: "returning" },
                { name: "walk(1)", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "Enter 1.right = 2 and count it",
          body:
            "Back in `walk(1)`, the right recursion starts. 2 is a real node, so compute `freq.get(2, 0) + 1 = 0 + 1 = 1` and store `freq[2] = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 2: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2)", args: "count 2", state: "active" },
                { name: "walk(1)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1" }, { key: "2", value: "1", state: "new" }] },
            { kind: "calc", label: "freq.get(2, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "2.left = 2 → descend again",
          body:
            "`walk(2)` also goes left first: there is a second 2 there (a leaf), so a new frame starts on top of the stack.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 2: "visited", 3: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2)", args: "node = 2 (leaf)", state: "active" },
                { name: "walk(2)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1" }, { key: "2", value: "1" }] },
          ],
        },
        {
          title: "Second 2: 1 + 1 = 2",
          body:
            "The leaf is another 2, and its tally is already 1. Compute `1 + 1 = 2` and overwrite: `freq[2] = 2`.\n\nNow 2 is the most frequent value seen so far.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 3: "active" } },
            { kind: "frames", label: "call stack", frames: [{ name: "walk(2)", args: "count 2 again", state: "active" }] },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1" }, { key: "2", value: "2", state: "found" }] },
            { kind: "calc", label: "freq.get(2, 0) + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Traversal complete: freq = {1: 1, 2: 2}",
          body:
            "The leaf has no children and no right subtree is left, so every frame returns. Each of the three nodes was counted exactly once.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 2],
              states: { 0: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1" }, { key: "2", value: "2" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "walk(1)", state: "done" }] },
          ],
        },
        {
          title: "best = max(1, 2) = 2",
          body:
            "Compare the tallies before filtering: `max(1, 2) = 2`. The winning frequency is 2 - nothing is dropped or kept yet.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tallies",
              values: [1, 2],
              indexLabels: ["value 1", "value 2"],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Keep the values with tally 2",
          body:
            "Walk the dictionary and keep only keys whose tally equals `best`: 1 has 1 ≠ 2 → drop it; 2 has 2 = 2 → keep it.\n\nAnswer: `[2]`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "freq", entries: [{ key: "1", value: "1", state: "muted" }, { key: "2", value: "2", state: "found" }] },
            { kind: "answer", label: "return", value: "[2]", sub: "2 appears twice, 1 only once" },
          ],
        },
      ],
    },
    {
      id: "inorder-runs",
      name: "Inorder + run length",
      tagline: "A BST's inorder walk is sorted - collect it and count adjacent runs, no dictionary needed.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "vals = []",
        "def inorder(node):",
        "    if not node:",
        "        return",
        "    inorder(node.left)",
        "    vals.append(node.val)",
        "    inorder(node.right)",
        "inorder(root)",
        "best = run = 0",
        "modes = []",
        "for i, v in enumerate(vals):",
        "    run = run + 1 if i and v == vals[i - 1] else 1",
        "    if run > best:",
        "        best, modes = run, [v]",
        "    elif run == best:",
        "        modes.append(v)",
        "return modes",
      ],
      code: `def find_mode(root):
    vals = []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        vals.append(node.val)
        inorder(node.right)
    inorder(root)
    best = run = 0
    modes = []
    for i, v in enumerate(vals):
        run = run + 1 if i and v == vals[i - 1] else 1
        if run > best:
            best, modes = run, [v]
        elif run == best:
            modes.append(v)
    return modes`,
      steps: [
        {
          title: "Inorder starts at 1",
          body:
            "In a BST, inorder (left → node → right) emits values in sorted order, so duplicates will be adjacent. Collect the values, then one pass over runs of equal values finds the modes.\n\nCall `inorder(1)`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 0: "active" } },
            { kind: "frames", label: "call stack", frames: [{ name: "inorder(1)", args: "node = 1", state: "active" }] },
            { kind: "vars", items: [{ name: "vals", value: "[]" }] },
          ],
        },
        {
          title: "1.left is None → return",
          body: "Inorder recurses left first: `inorder(None)` hits the base case and returns without appending anything.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(None)", args: "1.left", state: "returning" },
                { name: "inorder(1)", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "Visit 1 → vals = [1]",
          body:
            "The left side is done, so the node itself is appended: `vals = [1]`. In a BST this is the smallest value, and it opens the first run.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 0: "active" } },
            { kind: "frames", label: "call stack", frames: [{ name: "inorder(1)", args: "append 1", state: "active" }] },
            { kind: "vars", items: [{ name: "vals", value: "[1]" }] },
          ],
        },
        {
          title: "Right subtree: the leaf 2 is first",
          body:
            "`inorder(1.right = 2)` recurses left again and reaches the second 2 (the leaf) before the parent. Append it: `vals = [1, 2]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 0: "visited", 3: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(2)", args: "leaf", state: "active" },
                { name: "inorder(2)", state: "waiting" },
                { name: "inorder(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "vals", value: "[1, 2]" }] },
          ],
        },
        {
          title: "Back at the parent 2 → vals = [1, 2, 2]",
          body:
            "The leaf's right side is None, so control returns to the parent 2, which is appended too: `vals = [1, 2, 2]`.\n\nThe list is sorted - equal values sit side by side.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 0: "visited", 2: "active", 3: "visited" } },
            { kind: "frames", label: "call stack", frames: [{ name: "inorder(2)", args: "append 2", state: "active" }] },
            { kind: "vars", items: [{ name: "vals", value: "[1, 2, 2]", state: "found" }] },
          ],
        },
        {
          title: "i = 0, v = 1: first run → new best",
          body:
            "The scan starts with `best = run = 0`. There is no previous element, so the run resets to 1. Compare `1 > 0` - this run leads, so `best = 1` and `modes = [1]`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "1" },
                { name: "run", value: "1", state: "active" },
                { name: "best", value: "0 → 1" },
                { name: "modes", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "i = 1, v = 2: 2 ≠ 1 → run resets",
          body:
            "`2` differs from `vals[0] = 1`, so this is a new run of length 1. Compare `1 == best 1` - a tie - so 2 joins the modes: `modes = [1, 2]`.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "2" },
                { name: "prev", value: "1" },
                { name: "run", value: "1", state: "active" },
                { name: "best", value: "1" },
                { name: "modes", value: "[1, 2]" },
              ],
            },
          ],
        },
        {
          title: "i = 2, v = 2: run = 1 + 1 = 2",
          body:
            "`2 == vals[1] = 2`, so the run continues. Compute it first: `run = 1 + 1 = 2` - no comparison with `best` happens until this number exists.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 2],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "run + 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "run", value: "2", state: "active" }, { name: "best (still)", value: "1" }] },
          ],
        },
        {
          title: "2 > best 1 → modes = [2]",
          body:
            "The run of 2 beats the old best of 1, so `best = 2` and the mode list is **replaced**: `modes = [2]`.\n\n`[1, 2]` was correct while every count was 1 - now 2 is strictly more frequent.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 2],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1 → 2", state: "found" },
                { name: "modes", value: "[1, 2] → [2]" },
              ],
            },
          ],
        },
        {
          title: "Return [2]",
          body:
            "The scan is over and `modes = [2]`. No value appears three times, so this is final - and the tree was read in sorted order, so no dictionary was needed.",
          pseudoLine: 17,
          codeLine: 18,
          visual: [
            { kind: "array", label: "vals", values: [1, 2, 2], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[2]", sub: "O(n) time · O(n) space for vals" },
          ],
        },
      ],
    },
    {
      id: "morris-inorder",
      name: "Morris inorder (O(1) space)",
      tagline: "Thread the tree's own null pointers to walk inorder without recursion or a stack.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "node, best, count = root, 0, 0",
        "modes, prev = [], None",
        "while node:",
        "    if node.left:",
        "        pred = node.left",
        "        while pred.right and pred.right != node:",
        "            pred = pred.right",
        "        if not pred.right:",
        "            pred.right, node = node, node.left",
        "            continue",
        "        pred.right = None",
        "    count = count + 1 if node.val == prev else 1",
        "    prev = node.val",
        "    if count > best:",
        "        best, modes = count, [node.val]",
        "    elif count == best:",
        "        modes.append(node.val)",
        "    node = node.right",
        "return modes",
      ],
      code: `def find_mode(root):
    node, best, count = root, 0, 0
    modes, prev = [], None
    while node:
        if node.left:
            pred = node.left
            while pred.right and pred.right != node:
                pred = pred.right
            if not pred.right:
                pred.right, node = node, node.left
                continue
            pred.right = None
        count = count + 1 if node.val == prev else 1
        prev = node.val
        if count > best:
            best, modes = count, [node.val]
        elif count == best:
            modes.append(node.val)
        node = node.right
    return modes`,
      steps: [
        {
          title: "Morris setup",
          body:
            "Morris inorder gets O(1) auxiliary space by temporarily turning the rightmost node of a left subtree into a **thread** back to its parent. No recursion and no stack.\n\n`node = 1`, `best = count = 0`, `prev = None`, `modes = []`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "best", value: "0" },
                { name: "count", value: "0" },
                { name: "prev", value: "None" },
                { name: "modes", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Visit 1: prev is None → count = 1",
          body:
            "1 has no left child, so it is visited right away. With no previous value the run starts fresh: `count = 1`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "node.val", value: "1" },
                { name: "prev", value: "None" },
                { name: "count", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "1 > best 0 → best = 1",
          body:
            "A run of 1 beats the empty best, so `best = 1` and `modes = [1]`. Then `node = node.right = 2` ends the iteration.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 0: "visited" } },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "best", value: "1", state: "found" },
                { name: "modes", value: "[1]" },
                { name: "node", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Find predecessor: pred = 2, its right is None",
          body:
            "2 has a left child, so before visiting 2 we must find the rightmost node of its left subtree: start at `pred = node.left = 2`, then walk while `pred.right` exists.\n\nHere `pred.right` is None, so the walk stops immediately - `pred = 2` is the predecessor.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 2],
              states: { 2: "active", 3: "compare" },
              caption: "pred starts at index 3 (the leaf 2)",
            },
            { kind: "vars", items: [{ name: "pred", value: "2" }, { name: "pred.right", value: "None" }] },
          ],
        },
        {
          title: "Thread pred.right = 2, go left",
          body:
            "`pred.right` is None, so no thread exists yet. Set `pred.right = node` - a temporary thread from the leaf back to its parent - and descend `node = node.left`.\n\nThe `continue` skips the visit: this iteration only threads, it does not count 2 again.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 2],
              states: { 2: "visited", 3: "active" },
              connectors: [{ from: 3, to: 2, label: "thread", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "node", value: "2 (leaf)" }, { name: "pred.right", value: "2 (thread)" }] },
          ],
        },
        {
          title: "Leaf 2: count = 1 ties best → append",
          body:
            "The leaf 2 is visited: `prev = 1`, so `2 ≠ 1` and the run resets to `count = 1`. Compare with `best`: `1 == 1`, a tie - append 2: `modes = [1, 2]`.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 3: "active" } },
            {
              kind: "vars",
              items: [
                { name: "node.val", value: "2" },
                { name: "prev", value: "1" },
                { name: "count", value: "1" },
                { name: "best", value: "1" },
                { name: "modes", value: "[1, 2]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Follow the thread: node = 2",
          body:
            "`node = node.right` - but the leaf's right pointer is the thread we created, so we land back on the parent 2 instead of None.",
          pseudoLine: 18,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 2],
              states: { 2: "active", 3: "visited" },
              connectors: [{ from: 3, to: 2, label: "thread", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "node", value: "2 (parent)" }] },
          ],
        },
        {
          title: "pred.right == node → remove the thread",
          body:
            "Back at 2, the predecessor walk runs again - but this time `pred.right` points at `node` itself, which means the left subtree is finished. Remove the thread (`pred.right = None`) and fall through to visit 2 for real.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 2],
              states: { 2: "active", 3: "visited" },
              connectors: [{ from: 3, to: 2, label: "removed", tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "pred.right", value: "None (restored)" }] },
          ],
        },
        {
          title: "Visit 2: count = 1 + 1 = 2",
          body:
            "Now 2 is visited: `prev` is already 2 (the leaf), so the run continues. Compute `count = 1 + 1 = 2`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 2: "active", 3: "visited" } },
            { kind: "calc", label: "count + 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "prev", value: "2" }, { name: "count", value: "2", state: "active" }] },
          ],
        },
        {
          title: "2 > best 1 → modes = [2]",
          body:
            "The run of two 2s beats the best of 1: `best = 2` and the mode list is replaced by `[2]`.\n\n`node = node.right = None` then ends the loop - every node was visited exactly once.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, "null", 2, 2], states: { 0: "visited", 2: "found", 3: "found" } },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2", state: "found" },
                { name: "modes", value: "[2]" },
              ],
            },
          ],
        },
        {
          title: "Return [2]",
          body:
            "The loop ends when `node` becomes None. `modes = [2]` - and unlike the recursive inorder, Morris used no stack at all: the threads were created and removed as it went.",
          pseudoLine: 19,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "[2]", sub: "O(n) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
