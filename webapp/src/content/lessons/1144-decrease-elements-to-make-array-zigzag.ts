import type { Lesson } from "../../lib/types";

export const decreaseElementsToMakeArrayZigzag: Lesson = {
  question: 1144,
  statement:
    "Given an integer array `nums`, one move picks an element and decreases it by 1. Return the minimum number of moves needed to make `nums` a zigzag array: either every even index is greater than its neighbors, or every odd index is greater than its neighbors.",
  example: {
    input: "nums = [1, 2, 3]",
    output: "2",
    explanation:
      "Two moves on index 1 give [1, 0, 3] (1 > 0 < 3); two moves on index 2 give [1, 2, 1] (1 < 2 > 1). Both cost 2.",
  },
  tags: ["Array", "Greedy"],
  approaches: [
    {
      id: "one-at-a-time",
      name: "Decrease one at a time",
      tagline: "For each of the two zigzag shapes, keep decreasing every violating valley until both neighbors are bigger.",
      time: "O(n · max(nums))",
      space: "O(n)",
      pseudocode: [
        "best = infinity",
        "for parity in (0, 1):             # valleys sit on this parity",
        "    a = nums.copy()",
        "    ops = 0",
        "    for i in range(parity, len(a), 2):",
        "        while a[i] is not below both neighbors:",
        "            a[i] -= 1",
        "            ops += 1",
        "    best = min(best, ops)",
        "return best",
      ],
      code: `def moves_to_make_zigzag(nums):
    best = float("inf")
    for parity in (0, 1):              # valleys sit on this parity
        a = nums[:]
        ops = 0
        for i in range(parity, len(a), 2):
            while ((i > 0 and a[i] >= a[i - 1]) or
                   (i + 1 < len(a) and a[i] >= a[i + 1])):
                a[i] -= 1
                ops += 1
        best = min(best, ops)
    return best`,
      steps: [
        {
          title: "Two shapes, try both",
          body:
            "A zigzag array has exactly two possible shapes: valleys on even indexes, or valleys on odd indexes. Peaks never need a move - a peak only has to be larger than its neighbors, and pushing the valleys down always achieves that.\n\nSo for each parity: copy the array, then keep decreasing every valley until it is strictly below both of its neighbors.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "active", 2: "active" },
              caption: "parity 0: indexes 0 and 2 must become valleys",
            },
            {
              kind: "vars",
              items: [
                { name: "parity", value: "0" },
                { name: "ops", value: "0" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "i = 0: check 1 ≥ 2",
          body:
            "Index 0 has no left neighbor, so only the right one is checked: `a[0] = 1` against `a[1] = 2`.\n\n`1 >= 2` is false, so the while loop never runs here - zero decreases for this position.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [1, 2, 3],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "2",
              result: "False",
              verdictText: "already below the right neighbor → keep 1",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "ops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 3 ≥ 2 → one decrease",
          body:
            "Index 2 has left neighbor `a[1] = 2` and no right one. The check `3 >= 2` is true, so we perform a single move: `a[2]` drops from 3 to 2 and `ops` becomes 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [1, 2, 2],
              states: { 2: "active", 1: "compare" },
            },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "2",
              result: "True",
              verdictText: "not below yet → a[2] -= 1",
            },
            {
              kind: "vars",
              items: [
                { name: "a[2]", value: "2", state: "new" },
                { name: "ops", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 2 ≥ 2 → one more",
          body:
            "The while condition is checked again: `a[2] = 2` still ties `a[1] = 2`. A valley must be *strictly* smaller, so another move is made: `a[2]` becomes 1 and `ops` becomes 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [1, 2, 1],
              states: { 2: "active", 1: "compare" },
            },
            {
              kind: "calc",
              left: "2",
              op: "≥",
              right: "2",
              result: "True",
              verdictText: "a tie is not enough → a[2] -= 1",
            },
            {
              kind: "vars",
              items: [
                { name: "a[2]", value: "1", state: "new" },
                { name: "ops", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 1 ≥ 2 is false → stop",
          body:
            "Now `a[2] = 1 < a[1] = 2`, so the while loop ends for this valley. The first pattern is finished.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [1, 2, 1],
              states: { 2: "found", 1: "compare" },
              caption: "1 < 2 > 1 - a valid zigzag",
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "2",
              result: "False",
              verdictText: "strictly below → while ends",
            },
          ],
        },
        {
          title: "Parity 0 costs 2 → best = 2",
          body:
            "Record the cost of this pattern: `best = min(∞, 2) = 2`.\n\nThen reset for the second pattern: `parity = 1`, a fresh copy `a = [1, 2, 3]`, and `ops = 0`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "a (reset)",
              values: [1, 2, 3],
              states: { 1: "compare" },
              caption: "parity 1: only index 1 must become a valley",
            },
            {
              kind: "calc",
              left: "min(∞, 2)",
              op: "=",
              right: "2",
              result: "2",
              verdictText: "best so far",
            },
            {
              kind: "vars",
              items: [
                { name: "parity", value: "1" },
                { name: "ops", value: "0" },
                { name: "best", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 ≥ 1 → one decrease",
          body:
            "The only valley of parity 1 is index 1. Its left neighbor is `a[0] = 1`: `2 >= 1` is true, so one move makes `a[1] = 1` and `ops = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [1, 1, 3],
              states: { 1: "active", 0: "compare" },
            },
            {
              kind: "calc",
              left: "2",
              op: "≥",
              right: "1",
              result: "True",
              verdictText: "not below yet → a[1] -= 1",
            },
            {
              kind: "vars",
              items: [
                { name: "a[1]", value: "1", state: "new" },
                { name: "ops", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 1 ≥ 1 → decrease to 0",
          body:
            "A tie again: `1 >= 1` is true. One more move: `a[1] = 0` and `ops = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [1, 0, 3],
              states: { 1: "active", 0: "compare" },
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "1",
              result: "True",
              verdictText: "a tie is not enough → a[1] -= 1",
            },
            {
              kind: "vars",
              items: [
                { name: "a[1]", value: "0", state: "new" },
                { name: "ops", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 0 ≥ 3 is false → stop",
          body:
            "Check the right neighbor as well: `a[1] = 0` against `a[2] = 3` - `0 >= 3` is false. Both sides are satisfied, so the second pattern also costs 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [1, 0, 3],
              states: { 1: "found", 2: "compare" },
              caption: "1 > 0 < 3 - the other valid zigzag",
            },
            {
              kind: "calc",
              left: "0",
              op: "≥",
              right: "3",
              result: "False",
              verdictText: "strictly below → while ends",
            },
          ],
        },
        {
          title: "min(2, 2) = 2",
          body:
            "`best = min(2, 2) = 2`. Both patterns need two moves, so the answer is 2.\n\nThis simulation is correct but slow: every single move is simulated, so the work grows with the values, not just the length.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "a (final)",
              values: [1, 0, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "min(2, 2)",
              op: "=",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "minimum over both patterns",
            },
            { kind: "answer", label: "return", value: "2", sub: "two moves on either pattern" },
          ],
        },
      ],
    },
    {
      id: "one-parity-at-a-time",
      name: "One parity at a time",
      tagline: "A valley only has to drop below min(neighbor values) - compute that ceiling instead of simulating moves.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def cost(valley_parity):         # total moves if valleys sit there",
        "    total = 0",
        "    for i in range(valley_parity, n, 2):",
        "        left  = nums[i-1] if i > 0 else ∞",
        "        right = nums[i+1] if i+1 < n else ∞",
        "        limit = min(left, right)",
        "        total += max(nums[i] - limit + 1, 0)",
        "    return total",
        "return min(cost(0), cost(1))",
      ],
      code: `def moves_to_make_zigzag(nums):
    n = len(nums)

    def cost(valley_parity):
        total = 0
        for i in range(valley_parity, n, 2):
            left = nums[i - 1] if i > 0 else float("inf")
            right = nums[i + 1] if i + 1 < n else float("inf")
            limit = min(left, right)
            total += max(nums[i] - limit + 1, 0)
        return total

    return min(cost(0), cost(1))`,
      steps: [
        {
          title: "A valley has a ceiling",
          body:
            "A valley at index `i` only needs `nums[i] < nums[i-1]` and `nums[i] < nums[i+1]` (for the neighbors that exist). So the largest value it may keep is `limit = min(left, right)`, where a missing neighbor counts as ∞.\n\nStart with `cost(0)`: valleys on indexes 0 and 2, first valley `i = 0`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "compare", 2: "compare" },
              caption: "parity 0: indexes 0 and 2 are valleys",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "left", value: "∞", state: "active" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: min(∞, 2) = 2",
          body:
            "Index 0 has no left neighbor (∞) and its right neighbor is `nums[1] = 2`. The ceiling is the smaller one: `min(∞, 2) = 2`.\n\nSo index 0 may keep any value below 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "calc",
              left: "min(∞, 2)",
              op: "=",
              right: "2",
              result: "2",
              verdictText: "ceiling for i = 0",
            },
          ],
        },
        {
          title: "i = 0: max(1 − 2 + 1, 0) = 0",
          body:
            "`1 − 2 + 1 = 0`, and `max(0, 0) = 0`. Index 0 is already below its ceiling, so it contributes zero moves and `total` stays 0.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "found" },
            },
            {
              kind: "calc",
              left: "1 − 2",
              op: "+",
              right: "1",
              result: "0",
              verdictText: "max(0, 0) = 0 moves",
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "0" }],
            },
          ],
        },
        {
          title: "i = 2: left = 2, right = ∞",
          body:
            "Next valley of parity 0 is index 2 - the last element. It has left neighbor `nums[1] = 2` and no right neighbor, so `right = ∞`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 2: "active", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "left", value: "2", state: "active" },
                { name: "right", value: "∞", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2: min(2, ∞) = 2",
          body: "The ceiling is 2 - index 2 may only keep values below 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "min(2, ∞)",
              op: "=",
              right: "2",
              result: "2",
              verdictText: "ceiling for i = 2",
            },
          ],
        },
        {
          title: "i = 2: max(3 − 2 + 1, 0) = 2",
          body:
            "`3 − 2 + 1 = 2`: index 2 must drop to 1, which costs two moves. `total` becomes 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 2: "active" },
            },
            {
              kind: "calc",
              left: "3 − 2",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "drop 3 to 1 · 2 moves",
            },
            { kind: "vars", items: [{ name: "total", value: "2", state: "new" }] },
          ],
        },
        {
          title: "cost(0) = 2",
          body:
            "No more valleys for parity 0, so `cost(0)` returns `total = 2`. That is the move count when even indexes are valleys.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "visited", 2: "visited" },
              caption: "the shape this pattern produces",
            },
            { kind: "vars", items: [{ name: "cost(0)", value: "2", state: "found" }] },
          ],
        },
        {
          title: "cost(1): min(1, 3) = 1",
          body:
            "Run the same helper for parity 1: the only valley is index 1, whose neighbors are `nums[0] = 1` and `nums[2] = 3`.\n\nThe ceiling is `min(1, 3) = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 1: "active", 0: "compare", 2: "compare" },
            },
            {
              kind: "calc",
              left: "min(1, 3)",
              op: "=",
              right: "1",
              result: "1",
              verdictText: "ceiling for i = 1",
            },
          ],
        },
        {
          title: "cost(1): max(2 − 1 + 1, 0) = 2",
          body:
            "`2 − 1 + 1 = 2`, so index 1 must drop to 0 - two moves. `cost(1)` is 2 as well.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "2 − 1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "drop 2 to 0 · 2 moves",
            },
            { kind: "vars", items: [{ name: "cost(1)", value: "2", state: "found" }] },
          ],
        },
        {
          title: "min(2, 2) = 2",
          body:
            "Take the cheaper of the two patterns: `min(cost(0), cost(1)) = min(2, 2) = 2`.\n\nEach index is examined once per pattern - linear time, no move-by-move simulation.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "min(2, 2)",
              op: "=",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "cheapest zigzag",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "one-pass-both-parities",
      name: "One pass, both parities",
      tagline: "Charge every index to the bucket of its parity - one loop fills both pattern costs at once.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "cost = [0, 0]                  # cost[p]: moves if parity p holds the valleys",
        "for i in range(n):",
        "    left  = nums[i-1] if i > 0 else ∞",
        "    right = nums[i+1] if i+1 < n else ∞",
        "    limit = min(left, right)",
        "    cost[i % 2] += max(nums[i] - limit + 1, 0)",
        "return min(cost)",
      ],
      code: `def moves_to_make_zigzag(nums):
    n = len(nums)
    cost = [0, 0]
    for i in range(n):
        left = nums[i - 1] if i > 0 else float("inf")
        right = nums[i + 1] if i + 1 < n else float("inf")
        limit = min(left, right)
        cost[i % 2] += max(nums[i] - limit + 1, 0)
    return min(cost)`,
      steps: [
        {
          title: "One pass, two totals",
          body:
            "Instead of scanning twice, keep both answers alive: `cost[0]` for “valleys on even”, `cost[1]` for “valleys on odd”.\n\nEvery index `i` is charged to the bucket of its own parity using the same valley formula. In pattern 0 the even indexes are exactly the valleys; in pattern 1 the odd ones are. One loop fills both.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "cost[0]", value: "0" },
                { name: "cost[1]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: left = ∞, right = 2",
          body:
            "Read the neighbors of index 0 first: there is no left one, so `left = ∞`; the right one is `nums[1] = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "left", value: "∞" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 0: limit = min(∞, 2) = 2",
          body: "The ceiling is the smaller neighbor: 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "min(∞, 2)",
              op: "=",
              right: "2",
              result: "2",
            },
          ],
        },
        {
          title: "i = 0: charge max(1 − 2 + 1, 0) = 0",
          body:
            "`1 − 2 + 1 = 0`, so `cost[0] += 0` - index 0 is already below its ceiling.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "1 − 2",
              op: "+",
              right: "1",
              result: "0",
              verdictText: "max(0, 0) = 0 moves",
            },
            {
              kind: "vars",
              items: [
                { name: "cost[0]", value: "0" },
                { name: "cost[1]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: limit = min(1, 3) = 1",
          body:
            "For index 1 the neighbors are 1 and 3, so the ceiling is 1. This index is odd, so its moves will be charged to `cost[1]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 1: "active", 0: "visited", 2: "compare" },
            },
            {
              kind: "calc",
              left: "min(1, 3)",
              op: "=",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "i = 1: charge max(2 − 1 + 1, 0) = 2",
          body:
            "`2 − 1 + 1 = 2`, so `cost[1]` becomes 2. Pattern 1 would need index 1 to drop from 2 to 0.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "2 − 1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "drop 2 to 0 · 2 moves",
            },
            {
              kind: "vars",
              items: [
                { name: "cost[0]", value: "0" },
                { name: "cost[1]", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: limit = min(2, ∞) = 2",
          body:
            "Last index: left neighbor 2, no right neighbor (∞), so the ceiling is 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 2: "active", 1: "visited" },
            },
            {
              kind: "calc",
              left: "min(2, ∞)",
              op: "=",
              right: "2",
              result: "2",
            },
          ],
        },
        {
          title: "i = 2: charge max(3 − 2 + 1, 0) = 2",
          body:
            "`3 − 2 + 1 = 2`, so `cost[0]` becomes 2. Both patterns now hold a complete total.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "3 − 2",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "drop 3 to 1 · 2 moves",
            },
            {
              kind: "vars",
              items: [
                { name: "cost[0]", value: "2", state: "new" },
                { name: "cost[1]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "min([2, 2]) = 2",
          body:
            "`cost = [2, 2]`, so the answer is `min(cost) = 2`.\n\nEvery index was visited once and did O(1) work - the optimal O(n) time with O(1) extra space.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "one optimal result: 1 < 2 > 1",
            },
            {
              kind: "calc",
              left: "min(2, 2)",
              op: "=",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "cheapest zigzag",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
