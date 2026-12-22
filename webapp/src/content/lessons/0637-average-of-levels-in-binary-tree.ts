import type { Lesson } from "../../lib/types";

export const averageOfLevels: Lesson = {
  question: 637,
  statement:
    "Given the `root` of a binary tree, return the average value of the nodes on each level, from top to bottom, as an array of floats.",
  example: {
    input: "root = [3, 9, 20, null, null, 15, 7]",
    output: "[3.0, 14.5, 11.0]",
    explanation: "Level 0: 3 → 3.0 · level 1: (9 + 20) / 2 = 14.5 · level 2: (15 + 7) / 2 = 11.0.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "dfs-group",
      name: "DFS + group by depth",
      tagline: "Walk the tree once, append every value to its level's list, then average each list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "levels = []",
        "dfs(node, depth):",
        "    if node is None: return",
        "    if depth == len(levels): levels.append([])",
        "    levels[depth].append(node.val)",
        "    dfs(left, depth+1); dfs(right, depth+1)",
        "dfs(root, 0)",
        "return [sum(l) / len(l) for l in levels]",
      ],
      code: `def average_of_levels(root):
    levels = []
    def dfs(node, depth):
        if node is None:
            return
        if depth == len(levels):
            levels.append([])
        levels[depth].append(node.val)
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)
    dfs(root, 0)
    return [sum(vals) / len(vals) for vals in levels]`,
      steps: [
        {
          title: "Start: dfs(3, 0)",
          body:
            "A depth-first walk visits nodes one path at a time. To still group values by level, we pass `depth` down and use it as an index into `levels`.\n\nThe tree: 3 at the root, 9 and 20 on level 1, and 15 and 7 as the children of 20.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 3 · 9 20 · 15 7",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(3, 0)", args: "depth = 0", state: "active" }] },
            { kind: "vars", items: [{ name: "depth", value: "0" }, { name: "levels", value: "[]" }] },
          ],
        },
        {
          title: "Depth 0 is new → store 3",
          body:
            "Check first: `depth == len(levels)` is `0 == 0` → true, so a fresh empty list is appended for level 0. Then 3 is appended to it: `levels = [[3]]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "new level?", left: "0", op: "==", right: "0", result: "True" },
            { kind: "matrix", label: "levels", rows: [[3]], states: { "0,0": "found" } },
          ],
        },
        {
          title: "dfs(9, 1): depth 1 is new too",
          body:
            "Now `1 == len(levels) = 1` → true, so level 1 is created and 9 stored: `levels = [[3], [9]]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "new level?", left: "1", op: "==", right: "1", result: "True" },
            { kind: "matrix", label: "levels", rows: [[3], [9]], states: { "1,0": "found" } },
          ],
        },
        {
          title: "dfs(None, 2) returns instantly",
          body:
            "Both children of 9 are missing, so the next calls are `dfs(None, 2)`. The guard `if node is None: return` fires before any list work.\n\nThat guard is what makes the recursion safe at the leaves.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "9 has no children - the next calls are dfs(None, 2)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(None, 2)", state: "returning" },
                { name: "dfs(9, 1)", state: "waiting" },
                { name: "dfs(3, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "20 joins level 1: 1 == 2 is false",
          body:
            "`dfs(20, 1)` arrives when `len(levels)` is already 2, so `1 == 2` is false - no new list. 20 is appended next to 9: `levels = [[3], [9, 20]]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "new level?", left: "1", op: "==", right: "2", result: "False" },
            { kind: "matrix", label: "levels", rows: [[3], [9, 20]], states: { "1,0": "found", "1,1": "found" } },
          ],
        },
        {
          title: "15 opens level 2",
          body:
            "`dfs(15, 2)`: `2 == len(levels) = 2` → true, so level 2 is created and 15 lands in it: `levels = [[3], [9, 20], [15]]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "new level?", left: "2", op: "==", right: "2", result: "True" },
            { kind: "matrix", label: "levels", rows: [[3], [9, 20], [15]], states: { "2,0": "found" } },
          ],
        },
        {
          title: "7 completes level 2",
          body:
            "`dfs(7, 2)`: `2 == 3` is false, so 7 is appended to the existing level 2: `levels = [[3], [9, 20], [15, 7]]`.\n\nEvery level was created exactly once, by the first node that reached it.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
            },
            { kind: "calc", label: "new level?", left: "2", op: "==", right: "3", result: "False" },
            { kind: "matrix", label: "levels", rows: [[3], [9, 20], [15, 7]], states: { "2,0": "found", "2,1": "found" } },
          ],
        },
        {
          title: "Sum each level before dividing",
          body:
            "The walk is over, so each level's total is computed first - nothing is averaged yet.\n\nLevel 1: `9 + 20 = 29`. Level 2: `15 + 7 = 22`. Level 0 is just 3.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "level 1", left: "9", op: "+", right: "20", result: "29" },
            { kind: "calc", label: "level 2", left: "15", op: "+", right: "7", result: "22" },
            { kind: "matrix", label: "levels", rows: [[3], [9, 20], [15, 7]] },
          ],
        },
        {
          title: "Divide each sum by its count",
          body:
            "Now average: `3 / 1 = 3.0`, `29 / 2 = 14.5`, `22 / 2 = 11.0`.\n\nThe comprehension does exactly this for every level and returns `[3.0, 14.5, 11.0]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "level 0", left: "3", op: "/", right: "1", result: "3.0" },
            { kind: "calc", label: "level 1", left: "29", op: "/", right: "2", result: "14.5" },
            { kind: "calc", label: "level 2", left: "22", op: "/", right: "2", result: "11.0" },
            { kind: "answer", label: "return", value: "[3.0, 14.5, 11.0]", sub: "one average per level" },
          ],
        },
      ],
    },
    {
      id: "dfs-sums",
      name: "DFS with running sums",
      tagline: "Same walk, but each level keeps only a sum and a count - no lists of values.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "totals, counts = [], []",
        "dfs(node, depth):",
        "    if node is None: return",
        "    if depth == len(totals):",
        "        totals.append(0); counts.append(0)",
        "    totals[depth] += node.val",
        "    counts[depth] += 1",
        "    dfs(left, depth+1); dfs(right, depth+1)",
        "dfs(root, 0)",
        "return [totals[d] / counts[d] for d]",
      ],
      code: `def average_of_levels(root):
    totals, counts = [], []
    def dfs(node, depth):
        if node is None:
            return
        if depth == len(totals):
            totals.append(0)
            counts.append(0)
        totals[depth] += node.val
        counts[depth] += 1
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)
    dfs(root, 0)
    return [totals[d] / counts[d] for d in range(len(totals))]`,
      steps: [
        {
          title: "Start: dfs(3, 0)",
          body:
            "Instead of storing every value, keep two parallel lists: `totals[d]` and `counts[d]`. Their quotient is the average, so a level never needs its values again after being added.\n\nBoth lists start empty.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 3 · 9 20 · 15 7",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(3, 0)", args: "depth = 0", state: "active" }] },
            { kind: "vars", items: [{ name: "totals", value: "[]" }, { name: "counts", value: "[]" }] },
          ],
        },
        {
          title: "Depth 0 is new → open slots, add 3",
          body:
            "`0 == len(totals) = 0` → true, so a zero is appended to both lists. Then `totals[0] += 3` and `counts[0] += 1`.\n\n`totals = [3]`, `counts = [1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "new level?", left: "0", op: "==", right: "0", result: "True" },
            { kind: "vars", items: [{ name: "totals", value: "[3]", state: "found" }, { name: "counts", value: "[1]" }] },
          ],
        },
        {
          title: "dfs(9, 1): open level 1, add 9",
          body:
            "`1 == len(totals) = 1` → true, so level 1 gets its own slots. After adding 9: `totals = [3, 9]`, `counts = [1, 1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "new level?", left: "1", op: "==", right: "1", result: "True" },
            { kind: "vars", items: [{ name: "totals", value: "[3, 9]", state: "found" }, { name: "counts", value: "[1, 1]" }] },
          ],
        },
        {
          title: "dfs(20, 1): 1 == 2 is false, just add",
          body:
            "Level 1 already exists (`1 == 2` is false), so no new slots - only the running sum grows: `9 + 20 = 29` and the count becomes 2.\n\n`totals = [3, 29]`, `counts = [1, 2]` - the sum is accumulated, never averaged early.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "new level?", left: "1", op: "==", right: "2", result: "False" },
            { kind: "calc", label: "level 1 sum", left: "9", op: "+", right: "20", result: "29" },
            { kind: "vars", items: [{ name: "totals", value: "[3, 29]", state: "found" }, { name: "counts", value: "[1, 2]" }] },
          ],
        },
        {
          title: "dfs(15, 2): open level 2, add 15",
          body:
            "`2 == len(totals) = 2` → true: slots for level 2 are created and 15 is added.\n\n`totals = [3, 29, 15]`, `counts = [1, 2, 1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "new level?", left: "2", op: "==", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "totals", value: "[3, 29, 15]", state: "found" }, { name: "counts", value: "[1, 2, 1]" }] },
          ],
        },
        {
          title: "dfs(7, 2): add 7 to level 2",
          body:
            "`2 == 3` is false, so 7 joins the existing level 2: `15 + 7 = 22` and the count becomes 2.\n\n`totals = [3, 29, 22]`, `counts = [1, 2, 2]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
            },
            { kind: "calc", label: "new level?", left: "2", op: "==", right: "3", result: "False" },
            { kind: "calc", label: "level 2 sum", left: "15", op: "+", right: "7", result: "22" },
            { kind: "vars", items: [{ name: "totals", value: "[3, 29, 22]", state: "found" }, { name: "counts", value: "[1, 2, 2]" }] },
          ],
        },
        {
          title: "Divide sums by counts",
          body:
            "Every level already holds its sum and its count, so the answer is one division each: `3 / 1 = 3.0`, `29 / 2 = 14.5`, `22 / 2 = 11.0`.\n\nOnly O(h) call frames and O(levels) lists are used - no per-node storage.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "level 0", left: "3", op: "/", right: "1", result: "3.0" },
            { kind: "calc", label: "level 1", left: "29", op: "/", right: "2", result: "14.5" },
            { kind: "calc", label: "level 2", left: "22", op: "/", right: "2", result: "11.0" },
            { kind: "answer", label: "return", value: "[3.0, 14.5, 11.0]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "bfs-levels",
      name: "BFS level sums",
      tagline: "Process the tree one level at a time with a queue; sum each level, then divide by how many nodes it had.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "result = []",
        "q = [root]",
        "while q:",
        "    total, count = 0, 0",
        "    next_q = []",
        "    for node in q:",
        "        total += node.val; count += 1",
        "        push existing children into next_q",
        "    q = next_q",
        "    result.append(total / count)",
        "return result",
      ],
      code: `def average_of_levels(root):
    result = []
    q = [root]
    while q:
        total, count = 0, 0
        next_q = []
        for node in q:
            total += node.val
            count += 1
            if node.left:
                next_q.append(node.left)
            if node.right:
                next_q.append(node.right)
        q = next_q
        result.append(total / count)
    return result`,
      steps: [
        {
          title: "Queue starts with the root",
          body:
            "Breadth-first search processes the tree level by level: a queue holds exactly the current level, and the children collected while scanning it become the next level.\n\nStart with `q = [3]` and an empty result.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 3 · 9 20 · 15 7",
            },
            { kind: "hash", label: "queue (front → back)", entries: [{ key: "q[0]", value: "3", state: "active" }] },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Level 0: total = 3, count = 1",
          body:
            "The level starts with `total = 0`, `count = 0`. Popping 3 adds it: `total = 3`, `count = 1`.\n\nThe sum is complete before anything is divided.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "level 0 sum", left: "0", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "Enqueue 9 and 20",
          body:
            "While scanning the level, existing children are pushed into `next_q`: left first (9), then right (20). They form level 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "compare" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "next_q",
              entries: [
                { key: "next[0]", value: "9", state: "new" },
                { key: "next[1]", value: "20", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Average level 0: 3 / 1 = 3.0",
          body:
            "The level is done: `total / count = 3 / 1 = 3.0` is appended to the result, and `q` becomes `next_q`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "3", op: "/", right: "1", result: "3.0" },
            {
              kind: "hash",
              label: "queue (front → back)",
              entries: [
                { key: "q[0]", value: "9", state: "active" },
                { key: "q[1]", value: "20" },
              ],
            },
            { kind: "array", label: "result", values: ["3.0"], states: { 0: "found" } },
          ],
        },
        {
          title: "Level 1: 9 + 20 = 29, count 2",
          body:
            "Scan the two nodes of level 1: `total` becomes `9`, then `9 + 20 = 29`; `count` becomes 2.\n\nAgain the sum is finished first.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "level 1 sum", left: "9", op: "+", right: "20", result: "29" },
            { kind: "vars", items: [{ name: "total", value: "29" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "Enqueue 15 and 7",
          body:
            "15 is the left child of 20, 7 its right child - both are pushed, in that order, forming level 2.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            {
              kind: "hash",
              label: "next_q",
              entries: [
                { key: "next[0]", value: "15", state: "new" },
                { key: "next[1]", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Average level 1: 29 / 2 = 14.5",
          body:
            "`29 / 2 = 14.5` - true division always gives a float. It is appended: `result = [3.0, 14.5]`, and the queue becomes `[15, 7]`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "29", op: "/", right: "2", result: "14.5" },
            {
              kind: "hash",
              label: "queue (front → back)",
              entries: [
                { key: "q[0]", value: "15", state: "active" },
                { key: "q[1]", value: "7" },
              ],
            },
            { kind: "array", label: "result", values: ["3.0", "14.5"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Level 2: 15 + 7 = 22, count 2",
          body:
            "The last level: `15 + 7 = 22` with `count = 2`. Neither node has children, so `next_q` stays empty.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "calc", label: "level 2 sum", left: "15", op: "+", right: "7", result: "22" },
            { kind: "vars", items: [{ name: "total", value: "22" }, { name: "count", value: "2" }] },
          ],
        },
        {
          title: "Average level 2: 22 / 2 = 11.0",
          body:
            "`22 / 2 = 11.0` is appended: `result = [3.0, 14.5, 11.0]`. The queue is now empty, so the loop ends.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "22", op: "/", right: "2", result: "11.0" },
            { kind: "hash", label: "queue", entries: [], emptyHint: "empty" },
            {
              kind: "array",
              label: "result",
              values: ["3.0", "14.5", "11.0"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Return [3.0, 14.5, 11.0]",
          body:
            "Every node is enqueued once and dequeued once, so the total work is O(n). The queue never holds more than one level - O(w) for a tree of width w.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: "[3.0, 14.5, 11.0]", sub: "O(n) time · O(w) space" },
          ],
        },
      ],
    },
  ],
};
