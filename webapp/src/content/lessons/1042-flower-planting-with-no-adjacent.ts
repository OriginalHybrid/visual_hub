import type { Lesson } from "../../lib/types";

export const flowerPlantingWithNoAdjacent: Lesson = {
  question: 1042,
  statement:
    "You have `n` gardens labeled `1..n`, and `paths[i] = [x, y]` means a bidirectional path connects garden `x` and garden `y`. Plant each garden with one of 4 flower types so that any two connected gardens get different types, and return any valid assignment as `answer` where `answer[i]` is the flower type of garden `i + 1`. Every garden has at most 3 paths.",
  example: {
    input: "n = 3, paths = [[1,2],[2,3],[3,1]]",
    output: "[1,2,3]",
    explanation: "The three gardens form a triangle, so all three need different flowers - 1, 2, 3 is one valid answer.",
  },
  tags: ["Graph", "Greedy", "Backtracking"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Plant gardens left to right; on a clash undo the flower and try the next one.",
      time: "O(4ⁿ) worst case",
      space: "O(n) call stack",
      pseudocode: [
        "build graph from paths",
        "color = [0] * n",
        "paint(garden):",
        "    if garden == n: return True",
        "    for c in 1..4:",
        "        if no neighbor of garden has color c:",
        "            color[garden] = c",
        "            if paint(garden + 1): return True",
        "            color[garden] = 0      # undo",
        "    return False",
        "paint(0); return color",
      ],
      code: `def garden_no_adjacent(n, paths):
    graph = [[] for _ in range(n)]
    for x, y in paths:
        graph[x - 1].append(y - 1)
        graph[y - 1].append(x - 1)
    color = [0] * n
    def paint(garden):
        if garden == n:
            return True
        for c in range(1, 5):
            if all(color[g] != c for g in graph[garden]):
                color[garden] = c
                if paint(garden + 1):
                    return True
                color[garden] = 0
        return False
    paint(0)
    return color`,
      steps: [
        {
          title: "Build the adjacency first",
          body:
            "Before planting anything, turn `paths` into a neighbor list: garden 1 touches 2 and 3, garden 2 touches 1 and 3, garden 3 touches 1 and 2.\n\nThe matrix shows the same thing - a 1 means a path, and it is symmetric because paths are bidirectional.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "adjacency (1 = path)",
              rows: [
                [0, 1, 1],
                [1, 0, 1],
                [1, 1, 0],
              ],
              states: { "0,1": "active", "0,2": "active" },
              caption: "row and column = gardens 1..3 · garden 1 is connected to 2 and 3",
            },
            {
              kind: "hash",
              label: "neighbors",
              entries: [
                { key: "garden 1", value: "2, 3", state: "active" },
                { key: "garden 2", value: "1, 3" },
                { key: "garden 3", value: "1, 2" },
              ],
            },
          ],
        },
        {
          title: "Garden 1: check neighbors",
          body:
            "`paint(0)` starts at garden 1 and tries `c = 1`. Before planting, it checks every neighbor: gardens 2 and 3 are still 0, meaning no flower yet.\n\nNo neighbor uses flower 1, so the conflict check passes.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [0, 0, 0],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "active" },
              pointers: [{ name: "garden", index: 0 }],
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 0, to: 2, tone: "muted" },
              ],
              caption: "0 = not planted yet",
            },
            {
              kind: "hash",
              label: "neighbor flowers (c = 1)",
              entries: [
                { key: "garden 2", value: "0 - none", state: "muted" },
                { key: "garden 3", value: "0 - none", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "paint(0)", args: "garden 1, c = 1", state: "active" }],
            },
          ],
        },
        {
          title: "Plant 1, recurse",
          body:
            "The check passed, so `color[0] = 1` and we descend into `paint(1)` for garden 2.\n\nThe frame for `paint(0)` freezes until the deeper call returns.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 0, 0],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "garden", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "paint(1)", args: "garden 2", state: "active" },
                { name: "paint(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Garden 2: flower 1 clashes",
          body:
            "Garden 2 also tries `c = 1` first. But its neighbor garden 1 already wears flower 1 - the conflict check fails.\n\nSo flower 1 is skipped and the loop moves on to `c = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 0, 0],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "garden", index: 1 }],
              connectors: [{ from: 1, to: 0, label: "neighbor", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "neighbor flowers (c = 1)",
              entries: [
                { key: "garden 1", value: "flower 1", state: "found" },
                { key: "c = 1", value: "blocked", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Garden 2: flower 2 is free",
          body:
            "With `c = 2` the check is `2` against the neighbor set `{1}` - not used, so garden 2 takes flower 2: `color[1] = 2`. Then `paint(2)` is called for garden 3.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 2, 0],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "garden", index: 2 }],
            },
            {
              kind: "hash",
              label: "neighbor flowers (c = 2)",
              entries: [
                { key: "garden 1", value: "flower 1" },
                { key: "c = 2", value: "free → plant", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "paint(2)", args: "garden 3", state: "active" },
                { name: "paint(1)", args: "waiting", state: "waiting" },
                { name: "paint(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Garden 3: neighbors use 1, 2",
          body:
            "Garden 3 is connected to both others, now wearing flowers 1 and 2. The forbidden set is therefore `{1, 2}`.\n\nCollect it first - the choice comes in the next step.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 2, 0],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "garden", index: 2 }],
              connectors: [
                { from: 2, to: 0, label: "1", tone: "amber" },
                { from: 2, to: 1, label: "2", tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "forbidden flowers",
              entries: [
                { key: "1", value: "garden 1", state: "found" },
                { key: "2", value: "garden 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1, 2 blocked → plant 3",
          body:
            "Try in order: `1` is forbidden, `2` is forbidden, `3` is not - so `color[2] = 3`.\n\nEvery garden is planted now.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 2, 3],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              label: "candidates",
              items: [
                { name: "c = 1", value: "blocked", state: "muted" },
                { name: "c = 2", value: "blocked", state: "muted" },
                { name: "c = 3", value: "free → plant", state: "found" },
              ],
            },
          ],
        },
        {
          title: "paint(3): base case",
          body:
            "`paint(3)` is called with `garden == n` (`3 == 3`), so it returns True at once - all gardens are planted.\n\nEvery waiting frame receives True and returns it up the chain: the assignment is accepted.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [
                { name: "paint(3)", args: "garden == n → True", state: "returning" },
                { name: "paint(2)", args: "returns True", state: "returning" },
                { name: "paint(1)", args: "returns True", state: "returning" },
                { name: "paint(0)", args: "returns True", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "Return the colors",
          body:
            "`color` was filled in place, so `[1, 2, 3]` is returned: garden 1 gets flower 1, garden 2 flower 2, garden 3 flower 3.\n\nBacktracking is correct for any input, but it may explore 4ⁿ assignments - the next approach decides each garden in a single pass.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 2, 3],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3]", sub: "O(4ⁿ) worst case · O(n) stack" },
          ],
        },
      ],
    },
    {
      id: "greedy-neighbor-colors",
      name: "Greedy neighbor colors",
      tagline: "One pass in garden order: forbid the neighbors' flowers, then take the smallest free one.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "build graph from paths",
        "color = [0] * n",
        "for garden in 0..n-1:",
        "    used = colors already taken by neighbors",
        "    for c in 1..4:",
        "        if c not in used:",
        "            color[garden] = c",
        "            break",
        "return color",
      ],
      code: `def garden_no_adjacent(n, paths):
    graph = [[] for _ in range(n)]
    for x, y in paths:
        graph[x - 1].append(y - 1)
        graph[y - 1].append(x - 1)

    color = [0] * n
    for garden in range(n):
        used = {color[g] for g in graph[garden] if color[g]}
        for c in range(1, 5):
            if c not in used:
                color[garden] = c
                break
    return color`,
      steps: [
        {
          title: "Color gardens in order",
          body:
            "No backtracking now: walk gardens 1, 2, 3 and at each one pick the smallest flower no neighbor already uses.\n\n`color` starts as all zeros - nothing is planted yet.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [0, 0, 0],
              indexLabels: ["g1", "g2", "g3"],
              caption: "0 = not planted",
            },
            {
              kind: "hash",
              label: "neighbors",
              entries: [
                { key: "garden 1", value: "2, 3" },
                { key: "garden 2", value: "1, 3" },
                { key: "garden 3", value: "1, 2" },
              ],
            },
          ],
        },
        {
          title: "Garden 1: nothing forbidden",
          body:
            "Neighbors 2 and 3 are still 0, and the set comprehension ignores zeros (`if color[g]`). So `used = {}`.\n\nNo flower is forbidden at the first garden.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [0, 0, 0],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "active" },
              pointers: [{ name: "garden", index: 0 }],
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 0, to: 2, tone: "muted" },
              ],
            },
            { kind: "hash", label: "used", entries: [], emptyHint: "no neighbor has a flower yet" },
          ],
        },
        {
          title: "Smallest free flower: 1",
          body:
            "The inner loop tests `c = 1, 2, 3, 4` and stops at the first one not in `used`. With `used = {}`, that is 1 → `color[0] = 1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 0, 0],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "test order",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
              caption: "c = 1 is the first flower not in used",
            },
          ],
        },
        {
          title: "Garden 2: flower 1 taken",
          body:
            "Garden 2 touches garden 1 (flower 1) and garden 3 (still 0). Collecting the non-zero colors gives `used = {1}`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 0, 0],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "garden", index: 1 }],
              connectors: [{ from: 1, to: 0, label: "neighbor", tone: "amber" }],
            },
            { kind: "hash", label: "used", entries: [{ key: "1", value: "garden 1", state: "new" }] },
          ],
        },
        {
          title: "1 blocked → plant 2",
          body:
            "`c = 1` is in `used`, so it is skipped. `c = 2` is not → `color[1] = 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 2, 0],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              label: "candidates",
              items: [
                { name: "c = 1", value: "blocked", state: "muted" },
                { name: "c = 2", value: "free → plant", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Garden 3: 1 and 2 taken",
          body:
            "Garden 3 touches both other gardens, holding flowers 1 and 2 → `used = {1, 2}`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 2, 0],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "garden", index: 2 }],
              connectors: [
                { from: 2, to: 0, label: "1", tone: "amber" },
                { from: 2, to: 1, label: "2", tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "1", value: "garden 1" },
                { key: "2", value: "garden 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "1, 2 blocked → plant 3",
          body:
            "`1` and `2` are in `used`; `3` is free → `color[2] = 3`.\n\nWhy can this never get stuck? A garden has at most 3 neighbors, so at most 3 flowers can be forbidden - and there are 4.",
          pseudoLine: 7,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why 4 flowers are always enough",
            text: "At most 3 neighbors → at most 3 forbidden flowers → at least one of the 4 remains. That is exactly why the problem gives 4 types.",
          },
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 2, 3],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              label: "candidates",
              items: [
                { name: "c = 1", value: "blocked", state: "muted" },
                { name: "c = 2", value: "blocked", state: "muted" },
                { name: "c = 3", value: "free → plant", state: "found" },
              ],
            },
            { kind: "calc", label: "flowers left", left: "4", op: "−", right: "≤ 3", result: "≥ 1" },
          ],
        },
        {
          title: "Return [1, 2, 3]",
          body:
            "Every garden has a flower and every path joins two different flowers, so `[1, 2, 3]` is valid.\n\nEach garden and path is visited once: O(n + m) time.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "color",
              values: [1, 2, 3],
              indexLabels: ["g1", "g2", "g3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3]", sub: "O(n + m) time · O(n + m) space" },
          ],
        },
      ],
    },
  ],
};
