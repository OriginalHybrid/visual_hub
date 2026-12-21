import type { Lesson } from "../../lib/types";

export const pathSumIII: Lesson = {
  question: 437,
  statement:
    "Given the `root` of a binary tree and an integer `targetSum`, return the number of downward paths whose node values add up to `targetSum`. A path may start and end at any node, but it must follow parent → child links and contain at least one node.",
  example: {
    input: "root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8",
    output: "3",
    explanation: "The downward paths 5 → 3, 5 → 2 → 1 and −3 → 11 each sum to 8.",
  },
  tags: ["Tree", "Depth-First Search", "Prefix Sum", "Hash Table", "Binary Tree"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every node, walk down with a running sum and count the prefixes that hit the target.",
      time: "O(n²) worst",
      space: "O(h)",
      pseudocode: [
        "def pathSum(root, target):",
        "    if root is None: return 0",
        "    total = count_down(root, 0, target)",
        "    total += pathSum(root.left, target)",
        "    total += pathSum(root.right, target)",
        "    return total",
        "def count_down(node, prev, target):",
        "    if node is None: return 0",
        "    curr = prev + node.val",
        "    hits = 1 if curr == target else 0",
        "    return hits + count_down(left, curr, target) + count_down(right, curr, target)",
      ],
      code: `def pathSum(root, target):
    if root is None:
        return 0
    total = count_down(root, 0, target)
    total += pathSum(root.left, target)
    total += pathSum(root.right, target)
    return total

def count_down(node, prev, target):
    if node is None:
        return 0
    curr = prev + node.val
    hits = 1 if curr == target else 0
    return (hits
            + count_down(node.left, curr, target)
            + count_down(node.right, curr, target))`,
      steps: [
        {
          title: "Every node can start a path",
          body:
            "A path may begin anywhere, so `pathSum` runs once per node: count the paths starting here, then recurse into the left and right subtrees.\n\n`count_down(root, 0, target)` starts every downward walk with `prev = 0`, so each start node is measured from scratch.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "pathSum(10)", args: "target = 8", state: "active" }] },
            { kind: "vars", items: [{ name: "target", value: "8" }] },
          ],
        },
        {
          title: "Start at 10: 0 + 10 = 10",
          body:
            "The first start is the root. The running sum is `0 + 10 = 10`, which is not 8 - so this prefix is not a path.\n\nThe walk keeps going down. Every downward sum from 10 is listed below: 10, 15, 18, 21, 16, 17, 18, 7, 18 - none equals 8, so starting at 10 contributes 0.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10", verdict: "too-big", verdictText: "10 ≠ target 8" },
            {
              kind: "array",
              label: "downward sums from 10",
              values: [10, 15, 18, 21, 16, 17, 18, 7, 18],
              caption: "DFS order - none equals 8",
            },
          ],
        },
        {
          title: "Restart at 5: 0 + 5 = 5",
          body:
            "After the root's subtree, the outer call restarts at the left child. `prev` resets to 0, so the sum is `0 + 5 = 5`: too small, but the descent is not over.\n\nEvery path from here is measured starting at 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5", verdict: "too-small", verdictText: "5 < target 8" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count_down(5, 0)", args: "target = 8", state: "active" },
                { name: "pathSum(5)", state: "waiting" },
                { name: "pathSum(10)", args: "root scan done: 0 hits", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 + 3 = 8 → first hit",
          body:
            "Descend to 3: the running sum becomes `5 + 3 = 8`, exactly the target.\n\n`hits` becomes 1 for this prefix, so the start-at-5 count is now 1.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 1: "visited", 3: "active" },
            },
            { kind: "calc", left: "5", op: "+", right: "3", result: "8", verdict: "match", verdictText: "equals target 8" },
            { kind: "vars", items: [{ name: "hits at 3", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Other branch: 5 + 2 = 7",
          body:
            "Back at 5, the walk continues into the right child: `5 + 2 = 7`. Not 8 - but 2 has a child, so the path may still grow into a match.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 1: "visited", 3: "visited", 4: "active" },
            },
            { kind: "calc", left: "5", op: "+", right: "2", result: "7", verdict: "too-small", verdictText: "7 < target 8" },
          ],
        },
        {
          title: "7 + 1 = 8 → second hit",
          body:
            "Continue from 2 to its right child 1: `7 + 1 = 8`.\n\nAnother hit, so the start-at-5 count is 2. Both paths beginning at 5 have now been found.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 1: "visited", 4: "visited", 10: "active" },
            },
            { kind: "calc", left: "7", op: "+", right: "1", result: "8", verdict: "match", verdictText: "equals target 8" },
            { kind: "vars", items: [{ name: "paths from 5", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Start at 3: 3, 6, 1 - no hit",
          body:
            "The next start is 3 (index 3 of the tree). Its downward sums are `3`, `3 + 3 = 6` and `3 − 2 = 1`.\n\nNone equals 8, so this start contributes 0.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 3: "active" },
            },
            { kind: "array", label: "downward sums from 3", values: [3, 6, 1], caption: "3, 3+3, 3−2 - none equals 8" },
            { kind: "vars", items: [{ name: "hits", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Start at −3: −3 + 11 = 8 → third hit",
          body:
            "The right child of the root starts at −3. Running sums: `−3`, then `−3 + 11 = 8` - a hit.\n\nThat makes 3 in total. The remaining starts produce only 2, 3; 3; −2; 1; 11 - none can reach 8.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 2: "visited", 6: "active" },
            },
            { kind: "calc", left: "−3", op: "+", right: "11", result: "8", verdict: "match", verdictText: "equals target 8" },
            {
              kind: "hash",
              label: "starts left → their sums",
              entries: [
                { key: "2", value: "2, 3" },
                { key: "3 (leaf)", value: "3" },
                { key: "−2", value: "−2" },
                { key: "1", value: "1" },
                { key: "11", value: "11" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every node was used as a start and every downward path from it was summed, so the answer is 3: `5 → 3`, `5 → 2 → 1` and `−3 → 11`.\n\nRe-walking shared prefixes is the cost - a skewed tree checks O(n²) sums. The next approaches reuse prefix sums to avoid the repeats.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "5→3 · 5→2→1 · −3→11" },
          ],
        },
      ],
    },
    {
      id: "prefix-scan",
      name: "Prefix sums + scan",
      tagline: "Keep every root-to-node prefix sum; a path ending here matches when curr − an earlier prefix equals the target.",
      time: "O(n·h)",
      space: "O(h)",
      pseudocode: [
        "prefixes = [0]              # sum before the root",
        "def dfs(node, curr):",
        "    if node is None: return 0",
        "    curr += node.val",
        "    count = 0",
        "    for prev in prefixes:",
        "        diff = curr - prev",
        "        if diff == target: count += 1",
        "    prefixes.append(curr)",
        "    count += dfs(left) + dfs(right)",
        "    prefixes.pop()",
        "    return count",
      ],
      code: `def pathSum(root, target):
    prefixes = [0]

    def dfs(node, curr):
        if node is None:
            return 0
        curr += node.val
        count = 0
        for prev in prefixes:
            diff = curr - prev
            if diff == target:
                count += 1
        prefixes.append(curr)
        count += dfs(node.left, curr) + dfs(node.right, curr)
        prefixes.pop()
        return count

    return dfs(root, 0)`,
      steps: [
        {
          title: "A path is a difference of prefixes",
          body:
            "Let `curr` be the sum from the root down to the current node. Any downward path ending here equals `curr` minus the prefix at the node just above where the path starts.\n\nSo `curr − prev == target` for some earlier prefix means we found a path. `prefixes = [0]` covers paths that start at the root.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "active" },
            },
            { kind: "array", label: "prefixes on path", values: [0], caption: "sum before the root" },
            { kind: "vars", items: [{ name: "target", value: "8" }] },
          ],
        },
        {
          title: "Visit 10: 10 − 0 = 10",
          body:
            "`curr = 0 + 10 = 10`. Scan every stored prefix: only 0 is there, and `10 − 0 = 10 ≠ 8`.\n\nNo path ends at 10. Then push 10 so its children can subtract it.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "active" },
            },
            { kind: "array", label: "prefixes on path", values: [0, 10], states: { 0: "visited", 1: "active" }, caption: "10 was just pushed" },
            { kind: "hash", label: "curr − prev", entries: [{ key: "10−0", value: "10", state: "muted" }] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Visit 5: 15 − 10 = 5, 15 − 0 = 15",
          body:
            "`curr = 10 + 5 = 15`. Two prefixes lie on this path: `15 − 10 = 5` and `15 − 0 = 15`.\n\nNeither is 8. Push 15 and continue.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "array", label: "prefixes on path", values: [0, 10, 15], states: { 2: "active" } },
            {
              kind: "hash",
              label: "curr − prev",
              entries: [
                { key: "15−0", value: "15", state: "muted" },
                { key: "15−10", value: "5", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Visit 3: 18 − 10 = 8 → hit",
          body:
            "`curr = 15 + 3 = 18`. Now scan: `18 − 0 = 18`, `18 − 10 = 8`, `18 − 15 = 3`.\n\nThe second difference equals the target: the path from just after prefix 10 down to 18 - that is `5 → 3` - sums to 8. Count = 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 1: "visited", 3: "active" },
            },
            { kind: "array", label: "prefixes on path", values: [0, 10, 15, 18], states: { 3: "active" } },
            {
              kind: "hash",
              label: "curr − prev",
              entries: [
                { key: "18−0", value: "18", state: "muted" },
                { key: "18−10", value: "8", state: "found" },
                { key: "18−15", value: "3", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Leaves 3 and −2: 21 and 16 miss",
          body:
            "From 3 the walk reaches both children. At 3 (index 7), `curr = 21`: the differences 21, 11, 6, 3 all miss. At −2 (index 8), `curr = 16`: 16, 6, 1, −2 also miss.\n\nBoth are leaves, so both prefixes are popped - `prefixes` shrinks back to [0, 10, 15].",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 7: "visited", 8: "visited" },
            },
            { kind: "calc", left: "21", op: "−", right: "18", result: "3", verdict: "too-small", verdictText: "3 ≠ target 8" },
            { kind: "calc", left: "16", op: "−", right: "18", result: "−2", verdict: "too-small", verdictText: "−2 ≠ target 8" },
            { kind: "vars", items: [{ name: "count", value: "1" }, { name: "popped", value: "16, 18", state: "muted" }] },
          ],
        },
        {
          title: "Visit 2: 17 − 10 = 7, no hit",
          body:
            "Back on the right branch of 5: `curr = 15 + 2 = 17`. The prefixes on the path are [0, 10, 15] again (18 was popped), so the differences are `17 − 0 = 17`, `17 − 10 = 7`, `17 − 15 = 2`.\n\nNo 8. Push 17 and go to its child 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 4: "active" },
            },
            { kind: "array", label: "prefixes on path", values: [0, 10, 15, 17], states: { 3: "active" } },
            {
              kind: "hash",
              label: "curr − prev",
              entries: [
                { key: "17−0", value: "17", state: "muted" },
                { key: "17−10", value: "7", state: "muted" },
                { key: "17−15", value: "2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Visit 1: 18 − 10 = 8 → hit",
          body:
            "`curr = 17 + 1 = 18`. Differences: `18 − 0 = 18`, `18 − 10 = 8`, `18 − 15 = 3`, `18 − 17 = 1`.\n\nOne match, so count becomes 2. The matching path is `5 → 2 → 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 4: "visited", 10: "active" },
            },
            { kind: "array", label: "prefixes on path", values: [0, 10, 15, 17, 18], states: { 4: "active" } },
            {
              kind: "hash",
              label: "curr − prev",
              entries: [
                { key: "18−0", value: "18", state: "muted" },
                { key: "18−10", value: "8", state: "found" },
                { key: "18−15", value: "3", state: "muted" },
                { key: "18−17", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Visit −3: 7 − 10 = −3, no hit",
          body:
            "The root's right child: `curr = 10 − 3 = 7`. Prefixes on this path are [0, 10], so `7 − 0 = 7` and `7 − 10 = −3`.\n\nNo 8. Push 7.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 2: "active" },
            },
            { kind: "array", label: "prefixes on path", values: [0, 10, 7], states: { 2: "active" } },
            {
              kind: "hash",
              label: "curr − prev",
              entries: [
                { key: "7−0", value: "7", state: "muted" },
                { key: "7−10", value: "−3", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Visit 11: 18 − 10 = 8 → hit",
          body:
            "`curr = 7 + 11 = 18`. Differences: `18 − 0 = 18`, `18 − 10 = 8`, `18 − 7 = 11`.\n\nThe prefix 10 is the root, so the matching path is `−3 → 11`. Count = 3.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 2: "visited", 6: "active" },
            },
            { kind: "array", label: "prefixes on path", values: [0, 10, 7, 18], states: { 3: "active" } },
            {
              kind: "hash",
              label: "curr − prev",
              entries: [
                { key: "18−0", value: "18", state: "muted" },
                { key: "18−10", value: "8", state: "found" },
                { key: "18−7", value: "11", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The scan finds exactly the same three paths, but each node is visited once and scans at most `h` prefixes: O(n·h) instead of O(n²) in the worst case.\n\nReplacing the scan with a dictionary is the final step.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n·h) time · O(h) space" }],
        },
      ],
    },
    {
      id: "prefix-hash",
      name: "Prefix sums + hash map",
      tagline: "Store each prefix sum with its count so the complement lookup is O(1) - one pass over the tree.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "prefix = {0: 1}          # empty path: one prefix of sum 0",
        "def dfs(node, curr):",
        "    if node is None: return 0",
        "    curr += node.val",
        "    count = prefix.get(curr - target, 0)",
        "    prefix[curr] = prefix.get(curr, 0) + 1",
        "    count += dfs(left) + dfs(right)",
        "    prefix[curr] -= 1    # undo on the way out",
        "    if prefix[curr] == 0: del prefix[curr]",
        "    return count",
      ],
      code: `def pathSum(root, target):
    prefix = {0: 1}

    def dfs(node, curr):
        if node is None:
            return 0
        curr += node.val
        count = prefix.get(curr - target, 0)
        prefix[curr] = prefix.get(curr, 0) + 1
        count += dfs(node.left, curr) + dfs(node.right, curr)
        prefix[curr] -= 1
        if prefix[curr] == 0:
            del prefix[curr]
        return count

    return dfs(root, 0)`,
      steps: [
        {
          title: "Zero is a prefix too",
          body:
            "Same identity, but now prefix sums live in a dictionary with their counts. `prefix = {0: 1}`: one empty path has sum 0, so a path starting at the root is found as `curr − 0`.\n\n`prefix.get(curr - target, 0)` answers \"how many ancestors leave exactly target between them and me?\" in O(1).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "prefix", entries: [{ key: "0", value: "1" }] },
            { kind: "vars", items: [{ name: "target", value: "8" }, { name: "curr", value: "0" }] },
          ],
        },
        {
          title: "Visit 10: need = 10 − 8 = 2",
          body:
            "`curr = 0 + 10 = 10`. The complement is `10 − 8 = 2`: how many prefixes equal 2? `prefix.get(2, 0)` returns 0.\n\nNo hit. Then record this prefix: `prefix[10] = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "active" },
            },
            { kind: "calc", label: "need", left: "10", op: "−", right: "8", result: "2" },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "1" },
                { key: "10", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Visit 5: need = 15 − 8 = 7",
          body:
            "`curr = 10 + 5 = 15`, so `need = 15 − 8 = 7`. The map holds 0 and 10 - no 7.\n\nRecord `prefix[15] = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 1: "active" },
            },
            { kind: "calc", label: "need", left: "15", op: "−", right: "8", result: "7" },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "1" },
                { key: "10", value: "1" },
                { key: "15", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Visit 3: need = 18 − 8 = 10 → hit",
          body:
            "`curr = 15 + 3 = 18`, `need = 18 − 8 = 10`. And `prefix[10] = 1` - one ancestor prefix is exactly 10.\n\nThat ancestor is the root 10, so the path `5 → 3` sums to 8. Count = 1, then record 18.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 3: "active" },
            },
            { kind: "calc", label: "need", left: "18", op: "−", right: "8", result: "10", verdict: "match", verdictText: "10 is in prefix → 1 path" },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "1" },
                { key: "10", value: "1", state: "found" },
                { key: "15", value: "1" },
                { key: "18", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Leaf 3: need = 21 − 8 = 13, then undo",
          body:
            "`curr = 18 + 3 = 21`, `need = 13` - not in the map, so no hit. Record 21, and because the node is a leaf, immediately undo it: `prefix[21] -= 1` reaches 0, so the key is deleted.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 7: "active" },
            },
            { kind: "calc", label: "need", left: "21", op: "−", right: "8", result: "13" },
            {
              kind: "hash",
              label: "prefix (21 removed again)",
              entries: [
                { key: "0", value: "1" },
                { key: "10", value: "1" },
                { key: "15", value: "1" },
                { key: "18", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Visit −2: need = 16 − 8 = 8, undo",
          body:
            "`curr = 18 − 2 = 16`, `need = 8` - not in the map. Record 16, then undo it (leaf).\n\nBack at 3, 18 is undone as well: the map is {0: 1, 10: 1, 15: 1} again.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 8: "active" },
            },
            { kind: "calc", label: "need", left: "16", op: "−", right: "8", result: "8" },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "1" },
                { key: "10", value: "1" },
                { key: "15", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Visit 2: need = 17 − 8 = 9",
          body:
            "`curr = 15 + 2 = 17`, `need = 9` - not in {0, 10, 15}. No hit; record 17.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 4: "active" },
            },
            { kind: "calc", label: "need", left: "17", op: "−", right: "8", result: "9" },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "1" },
                { key: "10", value: "1" },
                { key: "15", value: "1" },
                { key: "17", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Visit 1: need = 18 − 8 = 10 → hit",
          body:
            "`curr = 17 + 1 = 18`, `need = 10` - the root prefix again. Count = 2, for the path `5 → 2 → 1`.\n\nRecord 18, then undo 18 and 17 on the way back up.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 10: "active" },
            },
            { kind: "calc", label: "need", left: "18", op: "−", right: "8", result: "10", verdict: "match", verdictText: "10 is in prefix → 1 path" },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "1" },
                { key: "10", value: "1", state: "found" },
                { key: "15", value: "1" },
                { key: "17", value: "1" },
                { key: "18", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Visit −3: need = 7 − 8 = −1",
          body:
            "`curr = 10 − 3 = 7`, `need = −1` - not in {0, 10}. No hit; record 7.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 2: "active" },
            },
            { kind: "calc", label: "need", left: "7", op: "−", right: "8", result: "−1" },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "1" },
                { key: "10", value: "1" },
                { key: "7", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Visit 11: need = 18 − 8 = 10 → hit",
          body:
            "`curr = 7 + 11 = 18`, `need = 10` → 1. Count = 3, for the path `−3 → 11`.\n\nEvery node was entered and left once and each lookup is O(1): O(n) time, with a map of at most `h + 1` keys.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, -3, 3, 2, "null", 11, 3, -2, "null", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 6: "active" },
            },
            { kind: "calc", label: "need", left: "18", op: "−", right: "8", result: "10", verdict: "match", verdictText: "10 is in prefix → 1 path" },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "0", value: "1" },
                { key: "10", value: "1", state: "found" },
                { key: "7", value: "1" },
                { key: "18", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The dictionary turns the scan into one lookup per node, so the whole tree is processed in O(n) time with O(h) extra space.\n\nFinal count: 3.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n) time · O(h) space" }],
        },
      ],
    },
  ],
};
