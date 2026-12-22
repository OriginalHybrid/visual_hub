import type { Lesson } from "../../lib/types";

export const palindromicPathsInBinaryTree: Lesson = {
  question: 1457,
  statement:
    "Given the `root` of a binary tree where every node holds a digit from 1 to 9, count the root-to-leaf paths that are pseudo-palindromic: the digits on the path can be rearranged into a palindrome, which happens exactly when at most one digit appears an odd number of times.",
  example: {
    input: "root = [2, 3, 1, 3, 1, null, 1]",
    output: "2",
    explanation:
      "The pseudo-palindromic paths are 2 → 3 → 3 (digits 2, 3, 3) and 2 → 1 → 1 (digits 2, 1, 1). The path 2 → 3 → 1 has three odd digits and cannot form a palindrome.",
  },
  tags: ["Tree", "Depth-First Search", "Bit Manipulation", "Binary Tree"],
  approaches: [
    {
      id: "collect-paths",
      name: "Collect every path",
      tagline: "Carry the whole path down the tree, then count digits at each leaf.",
      time: "O(n·h)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node, path):",
        "    if node is None: return 0",
        "    path.append(node.val)",
        "    if node is a leaf:",
        "        odd = number of values with an odd count in path",
        "        return 1 if odd <= 1 else 0",
        "    return dfs(left, path) + dfs(right, path)",
        "return dfs(root, [])",
      ],
      code: `def pseudo_palindromic_paths(root):
    def dfs(node, path):
        if node is None:
            return 0
        path = path + [node.val]
        if node.left is None and node.right is None:
            counts = {}
            for v in path:
                counts[v] = counts.get(v, 0) + 1
            odd = sum(c % 2 for c in counts.values())
            return 1 if odd <= 1 else 0
        return dfs(node.left, path) + dfs(node.right, path)
    return dfs(root, [])`,
      steps: [
        {
          title: "Start at the root 2",
          body:
            "The DFS carries the list of digits seen so far. At the root the path is just `[2]`.\n\nA palindrome needs at most one digit with an odd count - so every leaf will be judged from its path.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            { kind: "array", label: "path", values: [2], caption: "digits from root to node" },
          ],
        },
        {
          title: "2 has two children → not a leaf",
          body:
            "`node.left is None` is False and `node.right is None` is False, so the leaf test is `False and False` → False.\n\nThe path is not complete yet - keep descending.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active", 1: "compare", 2: "compare" },
            },
            { kind: "calc", left: "False", op: "and", right: "False", result: "False", verdictText: "not a leaf" },
          ],
        },
        {
          title: "Left to 3: path [2, 3]",
          body:
            "The recursive call passes the path onward - each branch owns its own copy, so the left subtree never sees the right subtree's digits.\n\nAt node 3 (index 1) the path is `[2, 3]`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active", 3: "compare", 4: "compare" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "array", label: "path", values: [2, 3] },
          ],
        },
        {
          title: "Left again to 3: path [2, 3, 3]",
          body:
            "Node 3 has children 3 and 1, so it is not a leaf either. Follow the left child.\n\nThe path now holds two 3s - a pair, which will not affect the parity check.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 3: "active" },
              pointers: [{ name: "node", index: 3 }],
            },
            { kind: "array", label: "path", values: [2, 3, 3] },
          ],
        },
        {
          title: "Leaf 3: no children",
          body:
            "At index 3 both children are `None`: `True and True` → True. This is a complete root-to-leaf path, so it is time to judge it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 3: "active" },
            },
            { kind: "calc", left: "True", op: "and", right: "True", result: "True", verdict: "match", verdictText: "leaf" },
          ],
        },
        {
          title: "Count the path: 2:1, 3:2",
          body:
            "Count each digit on the path: `2` appears once, `3` appears twice. A count is odd or even - only the parity matters.\n\nOdd values: 2 contributes 1, 3 contributes 0 → `odd = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "2", value: "1 → odd", state: "active" },
                { key: "3", value: "2 → even", state: "muted" },
              ],
            },
            { kind: "calc", label: "odd counts", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "odd = 1 ≤ 1 → count this path",
          body:
            "One odd digit is allowed (it becomes the middle of the palindrome: `3 2 3`). Return 1 and add it to the total.\n\n`total = 0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "≤", right: "1", result: "True", verdict: "match", verdictText: "at most one odd digit" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Leaf 1: three odd digits → 0",
          body:
            "The sibling path is `[2, 3, 1]`: every digit appears once, so all three counts are odd.\n\n`odd = 3 > 1` → return 0, `total` stays 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 4: "active" },
              pointers: [{ name: "leaf", index: 4 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1 → odd", state: "active" },
                { key: "2", value: "1 → odd", state: "active" },
                { key: "3", value: "1 → odd", state: "active" },
              ],
            },
            { kind: "calc", left: "1 + 1", op: "+", right: "1", result: "3", verdictText: "3 > 1 → not pseudo-palindromic" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "Right subtree: path [2, 1, 1] → total 2",
          body:
            "Back at the root, follow the right side: `2 → 1 → 1`. Counts are `1:2` (even) and `2:1` (odd) → `odd = 1`.\n\nReturn 1 and add it: `total = 1 + 1 = 2`. The `null` left child of the first 1 returns 0.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "visited", 6: "active", 5: "out" },
              pointers: [{ name: "leaf", index: 6 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2 → even", state: "muted" },
                { key: "2", value: "1 → odd", state: "active" },
              ],
            },
            { kind: "calc", label: "odd counts", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return total = 2",
          body:
            "Every root-to-leaf path was judged: 2 of them can be rearranged into a palindrome.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "paths 2→3→3 and 2→1→1" },
          ],
        },
      ],
    },
    {
      id: "count-array",
      name: "Count array DFS",
      tagline: "Ten digit counters instead of the whole path: copy, increment, then check how many are odd.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node, counts):",
        "    if node is None: return 0",
        "    counts = copy(counts)          # each branch gets its own tally",
        "    counts[node.val] += 1",
        "    if node is a leaf:",
        "        odd = how many of the 10 tallies are odd",
        "        return 1 if odd <= 1 else 0",
        "    return dfs(left, counts) + dfs(right, counts)",
        "return dfs(root, [0] * 10)",
      ],
      code: `def pseudo_palindromic_paths(root):
    def dfs(node, counts):
        if node is None:
            return 0
        counts = counts[:]
        counts[node.val] += 1
        if node.left is None and node.right is None:
            odd = sum(c % 2 for c in counts)
            return 1 if odd <= 1 else 0
        return dfs(node.left, counts) + dfs(node.right, counts)
    return dfs(root, [0] * 10)`,
      steps: [
        {
          title: "Root 2: counts[2] = 1",
          body:
            "`counts` has one slot per digit (indexes 0..9) and starts all zeros. Each node increments its own digit.\n\nAfter the root: only digit 2 is non-zero.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "hash", label: "counts (non-zero)", entries: [{ key: "2", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Left child 3: counts[3] = 1",
          body:
            "Before touching the tally, `counts[:]` makes a copy - so this branch's increments cannot leak into the sibling branch.\n\nNow `counts = {2: 1, 3: 1}`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "hash",
              label: "counts (non-zero)",
              entries: [
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Left-left 3: counts[3] = 2, leaf",
          body:
            "At index 3 the digit 3 is incremented again: `counts[3] = 2`. Both children are `None`, so the path is complete and the tallies are checked.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 3: "active" },
              pointers: [{ name: "node", index: 3 }],
            },
            {
              kind: "hash",
              label: "counts (non-zero)",
              entries: [
                { key: "2", value: "1 → odd", state: "active" },
                { key: "3", value: "2 → even", state: "muted" },
              ],
            },
            { kind: "calc", left: "True", op: "and", right: "True", result: "True", verdict: "match", verdictText: "leaf" },
          ],
        },
        {
          title: "odd = 1 → return 1, total 1",
          body:
            "Scan the ten tallies: only `counts[2] = 1` is odd → `odd = 1`. One odd digit is fine, so this path counts.\n\n`total = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "odd tallies", left: "1", op: "+", right: "0", result: "1" },
            { kind: "calc", left: "1", op: "≤", right: "1", result: "True", verdict: "match", verdictText: "pseudo-palindromic" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Sibling leaf 1: three odd tallies → 0",
          body:
            "The path `2 → 3 → 1` copies the root's tally and adds digit 1: `{2: 1, 3: 1, 1: 1}`.\n\nAll three are odd → `odd = 3 > 1` → return 0, `total` stays 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 4: "active" },
              pointers: [{ name: "node", index: 4 }],
            },
            {
              kind: "hash",
              label: "counts (non-zero)",
              entries: [
                { key: "1", value: "1 → odd", state: "active" },
                { key: "2", value: "1 → odd", state: "active" },
                { key: "3", value: "1 → odd", state: "active" },
              ],
            },
            { kind: "calc", left: "1 + 1", op: "+", right: "1", result: "3", verdictText: "3 > 1" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "Right branch: {2: 1, 1: 2} → total 2",
          body:
            "On the right: `2 → 1 → 1`. Digit 1 is incremented twice, so its tally is even; digit 2 stays odd.\n\n`odd = 1` → return 1 → `total = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "visited", 6: "active" },
              pointers: [{ name: "node", index: 6 }],
            },
            {
              kind: "hash",
              label: "counts (non-zero)",
              entries: [
                { key: "1", value: "2 → even", state: "muted" },
                { key: "2", value: "1 → odd", state: "active" },
              ],
            },
            { kind: "calc", label: "odd tallies", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return total = 2",
          body:
            "Each node is visited once and the tally scan is a fixed 10 slots, so the whole traversal is O(n) time with O(h) recursion depth.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(h) stack" },
          ],
        },
      ],
    },
    {
      id: "bitmask",
      name: "Path bitmask",
      tagline: "Encode digit parities as bits: XOR flips one bit per node, and mask & (mask − 1) tests for ≤ 1 odd digit.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node, mask):",
        "    if node is None: return 0",
        "    mask ^= 1 << node.val        # flip this digit's parity bit",
        "    if node is a leaf:",
        "        return 1 if mask & (mask - 1) == 0 else 0",
        "    return dfs(left, mask) + dfs(right, mask)",
        "return dfs(root, 0)",
      ],
      code: `def pseudo_palindromic_paths(root):
    def dfs(node, mask):
        if node is None:
            return 0
        mask ^= 1 << node.val
        if node.left is None and node.right is None:
            return 1 if mask & (mask - 1) == 0 else 0
        return dfs(node.left, mask) + dfs(node.right, mask)
    return dfs(root, 0)`,
      steps: [
        {
          title: "Root 2: flip bit 2 → 0b100",
          body:
            "Bit `d` of `mask` stores the parity of digit `d`: 1 = odd count, 0 = even. Visiting a digit XORs its bit, so a second visit flips it back to even.\n\n`mask = 0 ^ (1 << 2) = 4`, binary `0b100`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "calc", label: "mask ^= 1 << 2", left: "0", op: "^", right: "4", result: "4" },
            { kind: "hash", label: "digit parity", entries: [{ key: "2", value: "odd (bit 1)", state: "new" }] },
            { kind: "vars", items: [{ name: "mask", value: "0b100 = 4" }] },
          ],
        },
        {
          title: "Left child 3: 0b100 ^ 0b1000",
          body:
            "Digit 3 sets bit 3: `4 ^ 8 = 12`, binary `0b1100`.\n\nTwo odd digits so far - a path with both would not be pseudo-palindromic.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "calc", label: "mask ^= 1 << 3", left: "4", op: "^", right: "8", result: "12" },
            {
              kind: "hash",
              label: "digit parity",
              entries: [
                { key: "2", value: "odd (bit 1)", state: "muted" },
                { key: "3", value: "odd (bit 1)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "mask", value: "0b1100 = 12" }] },
          ],
        },
        {
          title: "Another 3: bit flips back off",
          body:
            "`12 ^ 8 = 4`, binary `0b100`. Digit 3 now appears twice on the path, so its parity is even again.\n\nOnly digit 2 is still odd.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 3: "active" },
              pointers: [{ name: "node", index: 3 }],
            },
            { kind: "calc", label: "mask ^= 1 << 3", left: "12", op: "^", right: "8", result: "4" },
            {
              kind: "hash",
              label: "digit parity",
              entries: [
                { key: "2", value: "odd (bit 1)", state: "active" },
                { key: "3", value: "even (bit 0)", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "mask", value: "0b100 = 4" }] },
          ],
        },
        {
          title: "Leaf test: 4 & 3 = 0 → count it",
          body:
            "Both children are `None`, so check `mask & (mask - 1)`. For a single set bit this clears it and gives 0; with two or more bits set something remains.\n\n`4 & 3 = 0` → pseudo-palindromic → return 1, `total = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc", left: "4", op: "&", right: "3", result: "0", verdict: "match", verdictText: "at most one bit set"
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Sibling leaf: 14 & 13 ≠ 0",
          body:
            "The path `2 → 3 → 1` has mask `12 ^ 2 = 14`, binary `0b1110` - three bits set.\n\n`14 & 13 = 12 ≠ 0` → return 0, `total` stays 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 4: "active" },
              pointers: [{ name: "leaf", index: 4 }],
            },
            {
              kind: "hash",
              label: "digit parity",
              entries: [
                { key: "1", value: "odd (bit 1)", state: "active" },
                { key: "2", value: "odd (bit 1)", state: "active" },
                { key: "3", value: "odd (bit 1)", state: "active" },
              ],
            },
            { kind: "calc", left: "14", op: "&", right: "13", result: "12", verdictText: "12 ≠ 0 → not pseudo-palindromic" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "Right child 1: 0b100 ^ 0b10",
          body:
            "Back at the root, the right child is digit 1: `4 ^ 2 = 6`, binary `0b110`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "calc", label: "mask ^= 1 << 1", left: "4", op: "^", right: "2", result: "6" },
            {
              kind: "hash",
              label: "digit parity",
              entries: [
                { key: "1", value: "odd (bit 1)", state: "new" },
                { key: "2", value: "odd (bit 1)", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "mask", value: "0b110 = 6" }] },
          ],
        },
        {
          title: "Another 1: 6 & 5 = 0 → total 2",
          body:
            "The last node is digit 1 again: `6 ^ 2 = 4`, binary `0b100`.\n\nLeaf test: `4 & 3 = 0` → pseudo-palindromic → return 1 → `total = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 3, 1, 3, 1, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 6: "active", 5: "out" },
              pointers: [{ name: "leaf", index: 6 }],
            },
            { kind: "calc", left: "4", op: "&", right: "3", result: "0", verdict: "match", verdictText: "one bit set" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return total = 2",
          body:
            "Each node does one XOR and each leaf one bit trick - O(n) time, O(h) recursion space, and no per-path counting at all. This is the optimal approach.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
