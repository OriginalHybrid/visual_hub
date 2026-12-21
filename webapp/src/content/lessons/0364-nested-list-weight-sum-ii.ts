import type { Lesson } from "../../lib/types";

export const nestedListWeightSumII: Lesson = {
  question: 364,
  statement:
    "Given a nested list of integers `nestedList`, return the sum of every integer weighted by its inverse depth: an integer at depth `d` (the outermost list is depth 1) weighs `maxDepth - d + 1`, so the deepest integers weigh 1 and the outermost weigh the most. In LeetCode the input is a list of `NestedInteger` objects; below, an integer is a plain `int` and a nested list is a Python `list`.",
  example: {
    input: "nestedList = [1, [4, [6]]]",
    output: "17",
    explanation:
      "The maximum depth is 3: 1 sits at depth 1 (weight 3), 4 at depth 2 (weight 2) and 6 at depth 3 (weight 1), so 1×3 + 4×2 + 6×1 = 17.",
  },
  tags: ["Depth-First Search", "Breadth-First Search", "Recursion"],
  approaches: [
    {
      id: "max-depth-then-sum",
      name: "Max depth, then weight",
      tagline: "The definition in two passes: measure how deep the list goes, then add each integer times maxDepth − depth + 1.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "max_depth(items):",
        "    best = 0",
        "    for item in items:",
        "        if item is a list:",
        "            best = max(best, max_depth(item))",
        "    return best + 1",
        "weighted(items, depth, top):",
        "    total = 0",
        "    for item in items:",
        "        if item is a list:",
        "            total += weighted(item, depth + 1, top)",
        "        else:",
        "            total += item * (top - depth + 1)",
        "    return total",
        "top = max_depth(nested)           # pass 1: how deep?",
        "return weighted(nested, 1, top)   # pass 2: weight it",
      ],
      code: `def depth_sum_inverse(nested):
    def max_depth(items):
        best = 0
        for item in items:
            if isinstance(item, list):
                best = max(best, max_depth(item))
        return best + 1
    def weighted(items, depth, top):
        total = 0
        for item in items:
            if isinstance(item, list):
                total += weighted(item, depth + 1, top)
            else:
                total += item * (top - depth + 1)
        return total
    top = max_depth(nested)
    return weighted(nested, 1, top)`,
      steps: [
        {
          title: "Pass 1: descend to find the deepest list",
          body:
            "The weight needs `maxDepth`, so first measure it. `max_depth` returns how many levels a list spans: a list with no list children returns `0 + 1 = 1`.\n\nCall it on the whole input. It cannot answer yet - it must look inside `[4, [6]]` first.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "max_depth([1, [4, [6]]])", args: "best = ?", state: "active" }],
            },
          ],
        },
        {
          title: "Enter [4, [6]]",
          body:
            "The item `[4, [6]]` is a list, so the recursive call goes one level down. The outer frame waits below for a number to come back.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "max_depth([4, [6]])", args: "best = ?", state: "active" },
                { name: "max_depth([1, [4, [6]]])", args: "best = ?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Enter [6]",
          body:
            "`[6]` is a list too, so we descend once more. This is the deepest nesting in the example.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "max_depth([6])", args: "best = ?", state: "active" },
                { name: "max_depth([4, [6]])", args: "best = ?", state: "waiting" },
                { name: "max_depth([1, [4, [6]]])", args: "best = ?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "[6] returns 0 + 1 = 1",
          body:
            "Inside `[6]`, `6` is an integer - no list child - so `best` stays 0 and the call returns `0 + 1 = 1`. That 1 is the depth of the `[6]` level.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "max_depth([6])",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "one level",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "max_depth([6])", args: "returns 1", state: "returning" },
                { name: "max_depth([4, [6]])", args: "best = max(0, 1)", state: "waiting" },
                { name: "max_depth([1, [4, [6]]])", args: "best = ?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "[4, [6]] returns 1 + 1 = 2",
          body:
            "Back in `[4, [6]]`, the child list reported 1: `best = max(0, 1) = 1`. Adding the level itself gives `1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "max_depth([4, [6]])",
              left: "max(0, 1)",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "two levels",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "max_depth([4, [6]])", args: "returns 2", state: "returning" },
                { name: "max_depth([1, [4, [6]]])", args: "best = max(0, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Outer returns 2 + 1 = 3",
          body:
            "At the top: `best = max(0, 2) = 2`, then `2 + 1 = 3`. The maximum depth is 3 - now every weight is fixed: `3 - depth + 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "max_depth(all)", left: "max(0, 2)", op: "+", right: "1", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "max_depth([1, [4, [6]]])", args: "returns 3", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "top", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Weight of 1: (3 − 1) + 1 = 3",
          body:
            "Pass 2 walks the list again, this time carrying `depth` and `top`. Flattened, the integers are `1, 4, 6` at depths 1, 2, 3.\n\nFirst `top - depth = 3 - 1 = 2`, then the `+ 1` gives weight 3. Contribution: `1 × 3 = 3`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "integers in order",
              values: [1, 4, 6],
              indexLabels: ["d1", "d2", "d3"],
              states: { 0: "active" },
            },
            { kind: "calc", label: "weight", left: "3 − 1", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "contribution", left: "1", op: "×", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Weight of 4: (3 − 2) + 1 = 2",
          body:
            "`4` sits one level deeper, so its weight drops by one: `3 - 2 + 1 = 2`. Contribution: `4 × 2 = 8`.\n\nRunning total: `3 + 8 = 11`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "integers in order",
              values: [1, 4, 6],
              indexLabels: ["d1", "d2", "d3"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", label: "weight", left: "3 − 2", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "contribution", left: "4", op: "×", right: "2", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "3 + 8 = 11" }] },
          ],
        },
        {
          title: "Weight of 6: (3 − 3) + 1 = 1",
          body:
            "The deepest integer has weight 1 - the definition from the bottom up. Contribution: `6 × 1 = 6`.\n\nRunning total: `11 + 6 = 17`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "integers in order",
              values: [1, 4, 6],
              indexLabels: ["d1", "d2", "d3"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", label: "weight", left: "3 − 3", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "contribution", left: "6", op: "×", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "total", value: "11 + 6 = 17" }] },
          ],
        },
        {
          title: "Total 3 + 8 + 6 = 17",
          body:
            "Both passes are linear, so the whole solution is O(n) time with O(h) stack space. Return 17.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "3 + 8", op: "+", right: "6", result: "17" },
            { kind: "answer", label: "return", value: "17", sub: "1×3 + 4×2 + 6×1" },
          ],
        },
      ],
    },
    {
      id: "level-sums",
      name: "Collect sums per level",
      tagline: "One traversal buckets every integer into its depth, then each level is weighted by how many levels remain below it.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "sums = []                     # sums[d-1] = total at depth d",
        "collect(items, depth):",
        "    if depth > len(sums):",
        "        sums.append(0)        # first visit to this depth",
        "    for item in items:",
        "        if item is a list:",
        "            collect(item, depth + 1)",
        "        else:",
        "            sums[depth - 1] += item",
        "collect(nested, 1)",
        "total = 0",
        "for i, level_sum in enumerate(sums):",
        "    total += level_sum * (len(sums) - i)",
        "return total",
      ],
      code: `def depth_sum_inverse(nested):
    sums = []
    def collect(items, depth):
        if depth > len(sums):
            sums.append(0)
        for item in items:
            if isinstance(item, list):
                collect(item, depth + 1)
            else:
                sums[depth - 1] += item
    collect(nested, 1)
    total = 0
    for i, level_sum in enumerate(sums):
        total += level_sum * (len(sums) - i)
    return total`,
      steps: [
        {
          title: "collect starts at depth 1",
          body:
            "Instead of measuring depth first, record one running sum per depth during a single traversal. `sums[d - 1]` will hold the total of all integers at depth `d`.\n\nCall `collect` on the whole list at depth 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "collect([1, [4, [6]]], 1)", state: "active" }],
            },
            { kind: "hash", label: "sums", entries: [], emptyHint: "no levels yet" },
          ],
        },
        {
          title: "Depth 1 is new → open bucket 0",
          body:
            "Before touching any item, make sure a bucket exists for this depth: depth 1 is greater than 0 buckets, so append one. The check runs first - later items can then safely use `sums[depth - 1]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [{ key: "depth 1", value: "0", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "1" },
                { name: "len(sums)", value: "0 → 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "1 is an integer → bucket 0: 0 + 1 = 1",
          body:
            "`1` is not a list, so it is added to its depth bucket: `sums[0] += 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "sums[0]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "sums", entries: [{ key: "depth 1", value: "1", state: "found" }] },
          ],
        },
        {
          title: "[4, [6]] recurses at depth 2",
          body:
            "The next item is a list, so the call goes one level deeper. The outer frame waits with its bucket already filled.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect([4, [6]], 2)", state: "active" },
                { name: "collect([1, [4, [6]]], 1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Depth 2 > 1 bucket → open bucket 1",
          body:
            "There is only one bucket so far, and 2 > 1, so a second bucket is appended before its items are read.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "depth 1", value: "1" },
                { key: "depth 2", value: "0", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "2" },
                { name: "len(sums)", value: "1 → 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "4 lands in bucket 1: 0 + 4 = 4",
          body:
            "`4` is an integer at depth 2, so it goes to `sums[1]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "sums[1]", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "depth 1", value: "1" },
                { key: "depth 2", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "[6] recurses at depth 3",
          body: "One more level down for the inner list.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect([6], 3)", state: "active" },
                { name: "collect([4, [6]], 2)", state: "waiting" },
                { name: "collect([1, [4, [6]]], 1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Depth 3 > 2 buckets → open bucket 2",
          body: "The deepest level gets its own bucket, again before any item is added to it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "depth 1", value: "1" },
                { key: "depth 2", value: "4" },
                { key: "depth 3", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "6 lands in bucket 2: 0 + 6 = 6",
          body:
            "The traversal is done. `sums = [1, 4, 6]` - one total per depth, with `len(sums) = 3` equal to the maximum depth.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "sums[2]", left: "0", op: "+", right: "6", result: "6" },
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "depth 1", value: "1" },
                { key: "depth 2", value: "4" },
                { key: "depth 3", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Depth 1 weighs 3 − 0 = 3",
          body:
            "Now weight each bucket. Level `i` (0-based) has `maxDepth - i = 3 - i` levels from itself to the bottom, which is exactly its inverse weight.\n\n`1 × 3 = 3`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "weight of depth 1", left: "3", op: "−", right: "0", result: "3" },
            { kind: "calc", label: "contribution", left: "1", op: "×", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Depth 2 weighs 3 − 1 = 2",
          body: "`4 × 2 = 8`, so the running total becomes `3 + 8 = 11`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "weight of depth 2", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "contribution", left: "4", op: "×", right: "2", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "3 + 8 = 11" }] },
          ],
        },
        {
          title: "Depth 3 weighs 3 − 2 = 1",
          body:
            "`6 × 1 = 6`, so `total = 11 + 6 = 17`. Every integer was visited once and every level was weighted once.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "weight of depth 3", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "contribution", left: "6", op: "×", right: "1", result: "6" },
            { kind: "answer", label: "return", value: "17", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "bfs-running-total",
      name: "BFS with running total",
      tagline: "Process level by level; add the running sum into the answer once per level, and every integer is counted exactly as many times as it has levels below it.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "level = list(nested)",
        "running = 0                  # sum of every integer seen so far",
        "weighted = 0                 # the answer being accumulated",
        "while level:",
        "    next_level = []",
        "    for item in level:",
        "        if item is a list:",
        "            next_level.extend(item)",
        "        else:",
        "            running += item",
        "    weighted += running",
        "    level = next_level",
        "return weighted",
      ],
      code: `def depth_sum_inverse(nested):
    level = list(nested)
    running = 0
    weighted = 0
    while level:
        next_level = []
        for item in level:
            if isinstance(item, list):
                next_level.extend(item)
            else:
                running += item
        weighted += running
        level = next_level
    return weighted`,
      steps: [
        {
          title: "Level 1 is the whole list",
          body:
            "Think breadth-first: the input is level 1, everything inside its lists is level 2, and so on.\n\nKeep two numbers: `running`, the sum of every integer seen so far, and `weighted`, the answer being built.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "level 1", values: ["1", "[4, [6]]"] },
            {
              kind: "vars",
              items: [
                { name: "running", value: "0" },
                { name: "weighted", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Integer 1 → running = 0 + 1 = 1",
          body:
            "Walk the level: `1` is an integer, so add it to `running`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "level 1",
              values: ["1", "[4, [6]]"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "running", value: "1", state: "found" }] },
          ],
        },
        {
          title: "List [4, [6]] → next level",
          body:
            "A list is not added - its contents are queued for the next level: `next_level = [4, [6]]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "level 1",
              values: ["1", "[4, [6]]"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "array", label: "next_level", values: ["4", "[6]"], states: { 0: "active", 1: "active" } },
          ],
        },
        {
          title: "Fold level 1 in: weighted = 0 + 1 = 1",
          body:
            "After the whole level is processed, add `running` to `weighted` once. The integer 1 has now been counted once - it will be counted again for every level below.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "running", value: "1" },
                { name: "weighted", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Level 2: 4 → running = 1 + 4 = 5",
          body:
            "Move to level 2: `[4, [6]]`. The integer `4` is added to `running`, while `[6]` is a list and slides into the next level.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "level 2",
              values: ["4", "[6]"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
            { kind: "vars", items: [{ name: "running", value: "5", state: "found" }] },
          ],
        },
        {
          title: "[6] slides to level 3",
          body: "The only list item in level 2 is `[6]`, so level 3 will be `[6]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "level 2",
              values: ["4", "[6]"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "array", label: "next_level", values: ["6"], states: { 0: "active" } },
          ],
        },
        {
          title: "Fold level 2 in: weighted = 1 + 5 = 6",
          body:
            "`weighted` grows by the new running sum. Notice what it means: `4` has been counted once, and `1` - still inside `running` - has now been counted twice.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "5", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "running", value: "5" },
                { name: "weighted", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Level 3: 6 → running = 5 + 6 = 11",
          body:
            "The last level holds `6`: `running = 5 + 6 = 11`. No lists remain, so `next_level` is empty.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "level 3", values: ["6"], states: { 0: "visited" } },
            { kind: "calc", left: "5", op: "+", right: "6", result: "11" },
            { kind: "vars", items: [{ name: "running", value: "11", state: "found" }] },
          ],
        },
        {
          title: "Fold level 3 in: weighted = 6 + 11 = 17",
          body:
            "`6` has been counted once, `4` twice and `1` three times - exactly `maxDepth - depth + 1`. No explicit depth was ever needed.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "6", op: "+", right: "11", result: "17" },
            {
              kind: "vars",
              items: [
                { name: "running", value: "11" },
                { name: "weighted", value: "17", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Level 4 empty → return 17",
          body:
            "`next_level` is empty, so the `while` loop ends and `weighted` is returned. Each item is visited once: O(n) time, O(w) space for the widest level.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "17", sub: "O(n) time · O(w) space" },
          ],
        },
      ],
    },
  ],
};
