import type { Lesson } from "../../lib/types";

export const evenOddTree: Lesson = {
  question: 1609,
  statement:
    "A binary tree is **Even-Odd** if every node on an even-indexed level has an odd value and the values strictly increase from left to right, while every node on an odd-indexed level has an even value and the values strictly decrease. The root sits on level 0. Given the root of a binary tree, return `true` if it is Even-Odd, `false` otherwise.",
  example: {
    input: "root = [1,10,4,3,null,7,9,12,8,6,null,null,2]",
    output: "true",
    explanation:
      "Level 0: [1] odd ↑ · level 1: [10, 4] even ↓ · level 2: [3, 7, 9] odd ↑ · level 3: [12, 8, 6, 2] even ↓.",
  },
  tags: ["Tree", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "levels-then-check",
      name: "Collect levels, then check",
      tagline: "Build every level as a list first, then validate parity and order level by level.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "q = [root]",
        "while q:",
        "    levels.append(values on this level)",
        "    q = children of q",
        "for depth, vals in enumerate(levels):",
        "    for i, v in enumerate(vals):",
        "        if v % 2 == depth % 2: return False",
        "        if i > 0 and depth is even and vals[i-1] >= v: return False",
        "        if i > 0 and depth is odd and vals[i-1] <= v: return False",
        "return True",
      ],
      code: `def is_even_odd(root):
    levels, q = [], [root]
    while q:
        levels.append([node.val for node in q])
        q = [c for node in q for c in (node.left, node.right) if c]
    for depth, vals in enumerate(levels):
        for i, v in enumerate(vals):
            if v % 2 == depth % 2:
                return False
            if i > 0 and depth % 2 == 0 and vals[i - 1] >= v:
                return False
            if i > 0 and depth % 2 == 1 and vals[i - 1] <= v:
                return False
    return True`,
      steps: [
        {
          title: "BFS groups nodes by level",
          body:
            "The easy plan: first collect the tree level by level, then check each level separately. `q` holds exactly one level at a time and starts as `[root]`.\n\nThe tree below is the example in LeetCode level order - `null` marks a missing child.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "root (level order)",
              values: [1, 10, 4, 3, "null", 7, 9, 12, 8, 6, "null", "null", 2],
              states: { 0: "active" },
              caption: "index 0 is the root",
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "[1]" },
                { name: "levels", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Level 0 = [1]",
          body:
            "Read the values of everything currently in `q` and append them as one level: `levels[0] = [1]`.\n\nThen line 5 replaces `q` with all children of that level, so the queue always holds exactly one wave of the BFS.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "level 0", values: [1], states: { 0: "active" } },
            { kind: "hash", label: "levels", entries: [{ key: "depth 0", value: "[1]", state: "new" }] },
          ],
        },
        {
          title: "Level 1 = [10, 4]",
          body:
            "The root 1 has children 10 and 4, so the next wave is `[10, 4]`. Every value of a level is grouped before any of its children are expanded.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "level 1",
              values: [10, 4],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "hash",
              label: "levels",
              entries: [
                { key: "depth 0", value: "[1]", state: "found" },
                { key: "depth 1", value: "[10, 4]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Levels 2 and 3 complete the tree",
          body:
            "From 10: 3 and null. From 4: 7 and 9 → level 2 = `[3, 7, 9]`.\n\nFrom 3: 12, 8. From 7: 6, null. From 9: null, 2 → level 3 = `[12, 8, 6, 2]`. The queue is empty now, so the collection loop ends.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "level 2", values: [3, 7, 9] },
            { kind: "array", label: "level 3", values: [12, 8, 6, 2] },
            {
              kind: "hash",
              label: "levels",
              entries: [
                { key: "depth 0", value: "[1]" },
                { key: "depth 1", value: "[10, 4]" },
                { key: "depth 2", value: "[3, 7, 9]", state: "new" },
                { key: "depth 3", value: "[12, 8, 6, 2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Depth 0: 1 is odd",
          body:
            "Validation. Even depths need odd values, odd depths need even values, and the failing test is `v % 2 == depth % 2`.\n\nAt depth 0: `1 % 2 = 1` while `0 % 2 = 0` - 1 ≠ 0, so 1 is odd on an even level. A single value has nothing to order yet.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "level 0", values: [1], states: { 0: "found" } },
            {
              kind: "calc",
              left: "1",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "odd on an even depth",
            },
          ],
        },
        {
          title: "Depth 1: both values even",
          body:
            "Now the parity rule flips: depth 1 is odd, so values must be even. `10 % 2 = 0` and `4 % 2 = 0`, and both differ from `depth % 2 = 1` - no early return.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "level 1",
              values: [10, 4],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "10", op: "%", right: "2", result: "0", verdict: "match", verdictText: "even ✓" },
            { kind: "calc", left: "4", op: "%", right: "2", result: "0", verdictText: "even ✓" },
          ],
        },
        {
          title: "Depth 1: 10 > 4",
          body:
            "Odd depths must strictly decrease. The guard is `vals[i-1] <= v`: for the pair (10, 4), `10 <= 4` is False, so there is no violation - the level goes down.\n\nDepth 2 will need the opposite direction.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "level 1",
              values: [10, 4],
              states: { 0: "compare", 1: "active" },
            },
            { kind: "calc", left: "10", op: ">", right: "4", result: "True", verdict: "match", verdictText: "strictly decreasing" },
          ],
        },
        {
          title: "Depth 2: every value is odd",
          body:
            "Depth 2 is even again → odd values. `3 % 2 = 1`, `7 % 2 = 1`, `9 % 2 = 1`, and `depth % 2 = 0`, so all three pass.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "level 2",
              values: [3, 7, 9],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "3", op: "%", right: "2", result: "1", verdict: "match", verdictText: "odd ✓" },
            {
              kind: "vars",
              items: [
                { name: "7 % 2", value: "1 ✓" },
                { name: "9 % 2", value: "1 ✓" },
              ],
            },
          ],
        },
        {
          title: "Depth 2: 3 < 7 < 9",
          body:
            "Even depths must strictly increase, guarded by `vals[i-1] >= v`. Since `3 < 7` and `7 < 9`, the guard is False for both pairs - no violation.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "level 2",
              values: [3, 7, 9],
              states: { 0: "found", 1: "compare", 2: "active" },
            },
            { kind: "calc", left: "3", op: "<", right: "7", result: "True", verdict: "match", verdictText: "increasing" },
            { kind: "calc", left: "7", op: "<", right: "9", result: "True", verdictText: "increasing" },
          ],
        },
        {
          title: "Depth 3: every value is even",
          body:
            "Odd depth → even values. `12 % 2 = 0`, `8 % 2 = 0`, `6 % 2 = 0`, `2 % 2 = 0`, all different from `3 % 2 = 1` - all pass.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "level 3",
              values: [12, 8, 6, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "12 % 2", value: "0 ✓" },
                { name: "8 % 2", value: "0 ✓" },
                { name: "6 % 2", value: "0 ✓" },
                { name: "2 % 2", value: "0 ✓" },
              ],
            },
          ],
        },
        {
          title: "Depth 3: strictly decreasing",
          body:
            "The last level must go down: `12 > 8 > 6 > 2`. Each neighbour is smaller than the one before, so the guard `vals[i-1] <= v` never fires.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "level 3",
              values: [12, 8, 6, 2],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
            },
            { kind: "calc", left: "12", op: ">", right: "8", result: "True", verdict: "match", verdictText: "decreasing" },
            { kind: "calc", left: "8", op: ">", right: "6", result: "True", verdictText: "decreasing" },
            { kind: "calc", left: "6", op: ">", right: "2", result: "True", verdictText: "decreasing" },
          ],
        },
        {
          title: "Every level passed → True",
          body:
            "No check ever returned False, so the collection and the validation both finish and the function returns True.\n\nCost: O(n) to collect the levels plus O(n) to validate them, with every value stored in `levels` - O(n) space.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "levels (all valid)",
              entries: [
                { key: "depth 0", value: "[1]", state: "found" },
                { key: "depth 1", value: "[10, 4]", state: "found" },
                { key: "depth 2", value: "[3, 7, 9]", state: "found" },
                { key: "depth 3", value: "[12, 8, 6, 2]", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "all levels satisfy parity and order" },
          ],
        },
      ],
    },
    {
      id: "dfs-last-per-depth",
      name: "DFS with last value per depth",
      tagline: "One preorder walk, remembering only the previous value seen at each depth.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "last = {}                        # depth -> previous value",
        "def dfs(node, depth):",
        "    if node is None: return True",
        "    if node.val % 2 == depth % 2: return False",
        "    if depth in last:",
        "        prev = last[depth]",
        "        if depth is even and prev >= node.val: return False",
        "        if depth is odd and prev <= node.val: return False",
        "    last[depth] = node.val",
        "    return dfs(node.left, depth+1) and dfs(node.right, depth+1)",
        "return dfs(root, 0)",
      ],
      code: `def is_even_odd(root):
    last = {}
    def dfs(node, depth):
        if node is None:
            return True
        if node.val % 2 == depth % 2:
            return False
        if depth in last:
            prev = last[depth]
            if depth % 2 == 0 and prev >= node.val:
                return False
            if depth % 2 == 1 and prev <= node.val:
                return False
        last[depth] = node.val
        return dfs(node.left, depth + 1) and dfs(node.right, depth + 1)
    return dfs(root, 0)`,
      steps: [
        {
          title: "dfs(1, 0) starts",
          body:
            "A different idea: one depth-first walk, remembering only the last value seen at each depth. Preorder visits every level left to right, so the previous value at a depth is always the left neighbour.\n\n`last` starts empty and the root is called with depth 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "level 0", values: [1], states: { 0: "active" } },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1, 0)", state: "active" }] },
            { kind: "hash", label: "last", entries: [], emptyHint: "nothing recorded yet" },
          ],
        },
        {
          title: "1 is odd on level 0",
          body:
            "The parity test is the same as before: `node.val % 2 == depth % 2` rejects the node. `1 % 2 = 1` and `0 % 2 = 0` differ, so 1 is a valid odd value on an even level.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "level 0", values: [1], states: { 0: "found" } },
            { kind: "calc", left: "1", op: "%", right: "2", result: "1", verdict: "match", verdictText: "odd ✓" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1, 0)", state: "active" }] },
          ],
        },
        {
          title: "Record last[0] = 1, go left",
          body:
            "Depth 0 is not in `last` yet, so the order check is skipped and `last[0] = 1` is stored.\n\nNow recurse into the left child: `dfs(10, 1)` runs while the parent frame waits.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "last", entries: [{ key: "0", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(10, 1)", state: "active" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "array", label: "level 1", values: [10, 4], states: { 0: "active" } },
          ],
        },
        {
          title: "10 is even on level 1",
          body: "`10 % 2 = 0` against `depth % 2 = 1` - different, so the even value is legal on an odd level.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "10", op: "%", right: "2", result: "0", verdict: "match", verdictText: "even ✓" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(10, 1)", state: "active" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "last[1] = 10, descend to 3",
          body:
            "Store `last[1] = 10` and recurse left again. The call stack now holds three frames: the deepest one runs, the others wait for its result.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "10", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 2)", state: "active" },
                { name: "dfs(10, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "array", label: "level 2", values: [3, 7, 9], states: { 0: "active" } },
          ],
        },
        {
          title: "3 is odd on level 2",
          body: "`3 % 2 = 1` against `2 % 2 = 0` - different, so 3 passes.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "%", right: "2", result: "1", verdict: "match", verdictText: "odd ✓" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 2)", state: "active" },
                { name: "dfs(10, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "last[2] = 3, descend to 12",
          body: "Record 3 for depth 2 and recurse into 12 - the first node ever seen at depth 3.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "10" },
                { key: "2", value: "3", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(12, 3)", state: "active" },
                { name: "dfs(3, 2)", state: "waiting" },
                { name: "dfs(10, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "array", label: "level 3", values: [12, 8, 6, 2], states: { 0: "active" } },
          ],
        },
        {
          title: "12: first value at depth 3",
          body:
            "Parity: `12 % 2 = 0` ≠ `3 % 2 = 1` ✓.\n\nThen `if depth in last` - depth 3 has no previous value, so no order check runs. `last[3] = 12`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "12", op: "%", right: "2", result: "0", verdict: "match", verdictText: "even ✓" },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "10" },
                { key: "2", value: "3" },
                { key: "3", value: "12", state: "new" },
              ],
            },
          ],
        },
        {
          title: "8 vs 12: 12 > 8",
          body:
            "Now depth 3 has a previous value: `prev = 12`. Odd depths must decrease, and `12 <= 8` is False - 8 is smaller, exactly right.\n\nUpdate `last[3] = 8` and continue.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "12", op: ">", right: "8", result: "True", verdict: "match", verdictText: "strictly decreasing" },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "10" },
                { key: "2", value: "3" },
                { key: "3", value: "8", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(8, 3)", state: "active" },
                { name: "dfs(3, 2)", state: "waiting" },
                { name: "dfs(10, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "7 vs 3: 3 < 7",
          body:
            "The left subtree of 3 is done, so the walk returns to depth 2 and visits 7. `prev = last[2] = 3`, and even depths must increase: `3 < 7` ✓.\n\n`last[2]` becomes 7.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "7", result: "True", verdict: "match", verdictText: "strictly increasing" },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "10" },
                { key: "2", value: "7", state: "active" },
                { key: "3", value: "8" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7, 2)", state: "active" },
                { name: "dfs(4, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "6 vs 8: 8 > 6",
          body:
            "Diving under 7 reaches 6 at depth 3. `prev = last[3] = 8` and `8 <= 6` is False - still decreasing. `last[3] = 6`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "8", op: ">", right: "6", result: "True", verdict: "match", verdictText: "strictly decreasing" },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "10" },
                { key: "2", value: "7" },
                { key: "3", value: "6", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "level 3",
              values: [12, 8, 6, 2],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted" },
            },
          ],
        },
        {
          title: "The remaining checks pass → True",
          body:
            "dfs(9, 2): prev 7, `7 < 9` ✓. dfs(2, 3): prev 6, `6 > 2` ✓. dfs(4, 1): prev 10, `10 > 4` ✓.\n\nEvery call returns True, so the `and` chain at every parent stays True and the root returns True. Space is O(h) for the frames plus O(h) for `last`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "7", op: "<", right: "9", result: "True", verdict: "match", verdictText: "increasing" },
            { kind: "calc", left: "6", op: ">", right: "2", result: "True", verdictText: "decreasing" },
            { kind: "calc", left: "10", op: ">", right: "4", result: "True", verdictText: "decreasing" },
            {
              kind: "hash",
              label: "last (final)",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "4" },
                { key: "2", value: "9" },
                { key: "3", value: "2" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "bfs-prev",
      name: "BFS with previous value",
      tagline: "Validate each level while you scan it: compare every node with the one just before it.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "q, level = [root], 0",
        "while q:",
        "    prev = None",
        "    for node in q:",
        "        if node.val % 2 == level % 2: return False",
        "        if prev is not None:",
        "            if level is even and prev.val >= node.val: return False",
        "            if level is odd and prev.val <= node.val: return False",
        "        prev = node",
        "    q = children of q",
        "    level += 1",
        "return True",
      ],
      code: `def is_even_odd(root):
    q = [root]
    level = 0
    while q:
        prev = None
        for node in q:
            if node.val % 2 == level % 2:
                return False
            if prev is not None:
                if level % 2 == 0 and prev.val >= node.val:
                    return False
                if level % 2 == 1 and prev.val <= node.val:
                    return False
            prev = node
        q = [c for node in q for c in (node.left, node.right) if c]
        level += 1
    return True`,
      steps: [
        {
          title: "One pass, level by level",
          body:
            "The optimal version never stores the levels: it validates each level while it is still in the queue. `q` starts with the root and `level` starts at 0.\n\n`prev` will be the previous node on the current level - `None` at the start of every level.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "root (level order)",
              values: [1, 10, 4, 3, "null", 7, 9, 12, 8, 6, "null", "null", 2],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "0" },
                { name: "prev", value: "None" },
                { name: "rule", value: "even level → odd ↑" },
              ],
            },
          ],
        },
        {
          title: "Level 0: 1 is odd",
          body:
            "Parity first: `1 % 2 = 1` ≠ `0 % 2 = 0`, so the odd value is legal on the even level 0.\n\nSince `prev` is None, there is nothing to compare against yet.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "level 0", values: [1], states: { 0: "active" } },
            { kind: "calc", left: "1", op: "%", right: "2", result: "1", verdict: "match", verdictText: "odd ✓" },
            { kind: "vars", items: [{ name: "prev", value: "None" }] },
          ],
        },
        {
          title: "prev = 1",
          body:
            "After the checks, `prev = node` remembers 1 for its right neighbour - there is none, so level 0 ends right here.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "array", label: "level 0", values: [1], states: { 0: "visited" } },
            { kind: "vars", items: [{ name: "prev", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Enqueue children → level 1",
          body:
            "The queue is replaced by the children of level 0: `[10, 4]`, and `level` increments to 1.\n\nFrom now on `prev` is reset to None at the top of every level.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "level 1",
              values: [10, 4],
              states: { 0: "active", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "1", state: "new" },
                { name: "prev", value: "1 → reset to None" },
              ],
            },
          ],
        },
        {
          title: "Level 1: 10 and 4 are even",
          body:
            "Odd level → even values. `10 % 2 = 0` and `4 % 2 = 0` both differ from `1 % 2 = 1`, so both pass.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "level 1",
              values: [10, 4],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "10", op: "%", right: "2", result: "0", verdict: "match", verdictText: "even ✓" },
            { kind: "calc", left: "4", op: "%", right: "2", result: "0", verdictText: "even ✓" },
          ],
        },
        {
          title: "Level 1: 10 > 4",
          body:
            "Order check for the second node: `prev = 10`, so the odd-level guard is `10 <= 4` - False, no violation, because 10 > 4.\n\nThe level decreases from left to right.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "level 1",
              values: [10, 4],
              states: { 0: "compare", 1: "active" },
            },
            { kind: "calc", left: "10", op: ">", right: "4", result: "True", verdict: "match", verdictText: "strictly decreasing" },
          ],
        },
        {
          title: "Level 2: 3, 7, 9 are odd",
          body:
            "Level 2 is even → odd values. `3 % 2 = 1`, `7 % 2 = 1`, `9 % 2 = 1`, all different from `2 % 2 = 0`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "level 2",
              values: [3, 7, 9],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "3", op: "%", right: "2", result: "1", verdict: "match", verdictText: "odd ✓" },
            {
              kind: "vars",
              items: [
                { name: "7 % 2", value: "1 ✓" },
                { name: "9 % 2", value: "1 ✓" },
              ],
            },
          ],
        },
        {
          title: "Level 2: 3 < 7 < 9",
          body:
            "Even level → strictly increasing. `3 < 7` and `7 < 9`, so the guard `prev.val >= node.val` never fires.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "level 2",
              values: [3, 7, 9],
              states: { 0: "compare", 1: "compare", 2: "active" },
            },
            { kind: "calc", left: "3", op: "<", right: "7", result: "True", verdict: "match", verdictText: "increasing" },
            { kind: "calc", left: "7", op: "<", right: "9", result: "True", verdictText: "increasing" },
          ],
        },
        {
          title: "Level 3: all even",
          body:
            "Level 3 is odd → even values. 12, 8, 6 and 2 all have `% 2 = 0` ≠ `3 % 2 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "level 3",
              values: [12, 8, 6, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "12 % 2", value: "0 ✓" },
                { name: "8 % 2", value: "0 ✓" },
                { name: "6 % 2", value: "0 ✓" },
                { name: "2 % 2", value: "0 ✓" },
              ],
            },
          ],
        },
        {
          title: "Level 3: 12 > 8 > 6 > 2",
          body:
            "Strictly decreasing on an odd level: each neighbour is smaller than the last, so the guard never fires.\n\nAfter this level the queue is empty.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "level 3",
              values: [12, 8, 6, 2],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
            },
            { kind: "calc", left: "12", op: ">", right: "8", result: "True", verdict: "match", verdictText: "decreasing" },
            { kind: "calc", left: "8", op: ">", right: "6", result: "True", verdictText: "decreasing" },
            { kind: "calc", left: "6", op: ">", right: "2", result: "True", verdictText: "decreasing" },
          ],
        },
        {
          title: "Queue empty → True",
          body:
            "The while loop ends when `q` is empty, and nothing ever returned False, so `return True`.\n\nEvery node was processed exactly once and `q` holds at most one level - O(n) time, O(w) space for the widest level.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(w) space" },
          ],
        },
      ],
    },
  ],
};
