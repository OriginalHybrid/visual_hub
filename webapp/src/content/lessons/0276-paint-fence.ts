import type { Lesson } from "../../lib/types";

export const paintFence: Lesson = {
  question: 276,
  statement:
    "You are painting a fence of `n` posts with `k` colors. Adjacent posts may share a color, but no three consecutive posts may all have the same color. Return the number of valid ways to paint the fence.",
  example: {
    input: "n = 3, k = 2",
    output: "6",
    explanation:
      "With 3 posts and 2 colors there are 8 paintings; only 000 and 111 have three equal posts in a row.",
  },
  tags: ["Dynamic Programming", "Math"],
  approaches: [
    {
      id: "enumerate",
      name: "Enumerate every painting",
      tagline: "Try all kⁿ colorings and keep only the ones without three equal neighbors.",
      time: "O(kⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for painting in all k^n colorings:",
        "    if every window of 3 has a color change:",
        "        total += 1",
        "return total",
      ],
      code: `from itertools import product

def num_ways(n, k):
    total = 0
    for painting in product(range(k), repeat=n):
        if all(painting[i] != painting[i + 1]
               or painting[i + 1] != painting[i + 2]
               for i in range(n - 2)):
            total += 1
    return total`,
      steps: [
        {
          title: "All 2³ = 8 paintings",
          body:
            "Every post picks a color independently, so there are kⁿ candidates: `2 · 2 · 2 = 8` when n = 3 and k = 2.\n\nEach row of the grid is one painting; the columns are posts 0, 1 and 2.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "all paintings",
              rows: [
                [0, 0, 0],
                [0, 0, 1],
                [0, 1, 0],
                [0, 1, 1],
                [1, 0, 0],
                [1, 0, 1],
                [1, 1, 0],
                [1, 1, 1],
              ],
              caption: "row = one painting · column = post index",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "2" },
                { name: "candidates", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Check 000: compare neighbors",
          body:
            "A painting is valid when every window of three posts contains a color change. In 000 both neighboring pairs are equal: `0 = 0` and `0 = 0`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "all paintings",
              rows: [
                [0, 0, 0],
                [0, 0, 1],
                [0, 1, 0],
                [0, 1, 1],
                [1, 0, 0],
                [1, 0, 1],
                [1, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "compare", "0,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "000 · post 0 vs 1", value: "0 = 0 → same" },
                { name: "000 · post 1 vs 2", value: "0 = 0 → same" },
              ],
            },
          ],
        },
        {
          title: "000 fails → not counted",
          body:
            "Both comparisons are “same”, so the window has no color change and `all(...)` is False. The painting is skipped and `total` stays 0.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "all paintings",
              rows: [
                [0, 0, 0],
                [0, 0, 1],
                [0, 1, 0],
                [0, 1, 1],
                [1, 0, 0],
                [1, 0, 1],
                [1, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out" },
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "001, 010, 011 pass",
          body:
            "001: `0 = 0` then `0 ≠ 1` - one change is enough. 010: `0 ≠ 1` and `1 ≠ 0`. 011: `0 ≠ 1` and `1 = 1`.\n\nEach valid painting adds 1 to the counter: `total = 3`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "all paintings",
              rows: [
                [0, 0, 0],
                [0, 0, 1],
                [0, 1, 0],
                [0, 1, 1],
                [1, 0, 0],
                [1, 0, 1],
                [1, 1, 0],
                [1, 1, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "3,0": "found",
                "3,1": "found",
                "3,2": "found",
              },
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "100, 101, 110 pass too",
          body:
            "100: `1 ≠ 0`, `0 = 0`. 101: `1 ≠ 0`, `0 ≠ 1`. 110: `1 = 1`, `1 ≠ 0`. Every window still contains a change.\n\n`total = 6`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "all paintings",
              rows: [
                [0, 0, 0],
                [0, 0, 1],
                [0, 1, 0],
                [0, 1, 1],
                [1, 0, 0],
                [1, 0, 1],
                [1, 1, 0],
                [1, 1, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "3,0": "found",
                "3,1": "found",
                "3,2": "found",
                "4,0": "found",
                "4,1": "found",
                "4,2": "found",
                "5,0": "found",
                "5,1": "found",
                "5,2": "found",
                "6,0": "found",
                "6,1": "found",
                "6,2": "found",
              },
            },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Check 111: 1 = 1 twice",
          body:
            "The last painting repeats one color three times - both neighboring pairs are equal again.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "all paintings",
              rows: [
                [0, 0, 0],
                [0, 0, 1],
                [0, 1, 0],
                [0, 1, 1],
                [1, 0, 0],
                [1, 0, 1],
                [1, 1, 0],
                [1, 1, 1],
              ],
              states: { "7,0": "active", "7,1": "compare", "7,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "111 · post 0 vs 1", value: "1 = 1 → same" },
                { name: "111 · post 1 vs 2", value: "1 = 1 → same" },
              ],
            },
          ],
        },
        {
          title: "Return total = 6",
          body:
            "111 is rejected like 000, and the loop is over: 6 of the 8 paintings are valid.\n\nEnumeration is correct but exponential - at n = 30 there are already over a billion paintings to test.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "all paintings",
              rows: [
                [0, 0, 0],
                [0, 0, 1],
                [0, 1, 0],
                [0, 1, 1],
                [1, 0, 0],
                [1, 0, 1],
                [1, 1, 0],
                [1, 1, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "3,0": "found",
                "3,1": "found",
                "3,2": "found",
                "4,0": "found",
                "4,1": "found",
                "4,2": "found",
                "5,0": "found",
                "5,1": "found",
                "5,2": "found",
                "6,0": "found",
                "6,1": "found",
                "6,2": "found",
                "7,0": "out",
                "7,1": "out",
                "7,2": "out",
              },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(kⁿ · n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "array-dp",
      name: "DP table",
      tagline: "Count valid fences of each length: the last post either adds to a fence of i−1 or i−2.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "ways[1] = k",
        "ways[2] = k * k",
        "for i in 3..n:",
        "    pair_sum = ways[i - 1] + ways[i - 2]",
        "    ways[i] = (k - 1) * pair_sum",
        "return ways[n]",
      ],
      code: `def num_ways(n, k):
    if n == 1:
        return k
    ways = [0] * (n + 1)
    ways[1] = k
    ways[2] = k * k
    for i in range(3, n + 1):
        pair_sum = ways[i - 1] + ways[i - 2]
        ways[i] = (k - 1) * pair_sum
    return ways[n]`,
      steps: [
        {
          title: "One post: k = 2 ways",
          body:
            "Build the answer for small fences first: `ways[i]` = valid paintings of `i` posts. With one post there is no neighbor to clash with, so every color works: `ways[1] = k = 2`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: ["2", "?", "?"],
              indexLabels: [1, 2, 3],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "Two posts: k · k = 4",
          body:
            "Two posts can never form three in a row, so both are free: `ways[2] = k · k = 4` - that is 00, 01, 10 and 11.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: ["2", "4", "?"],
              indexLabels: [1, 2, 3],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "i = 3: look at the last two",
          body:
            "Post 3 is appended to a smaller valid fence, in two possible ways:\n\n- it differs from post 2: any of the `ways[2]` fences, times `k - 1` colors;\n- it equals post 2: then post 2 had to differ from post 1, which is exactly the `(k - 1) · ways[1]` fences.\n\nBoth terms share `k - 1`, so `ways[3] = (k - 1) · (ways[2] + ways[1])`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: ["2", "4", "?"],
              indexLabels: [1, 2, 3],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i-2", index: 0 },
                { name: "i-1", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "k − 1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Add: 4 + 2 = 6",
          body:
            "Compute the bracket first: `ways[2] + ways[1] = 4 + 2 = 6`. This is the number of prefixes that can be extended either way.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: ["2", "4", "?"],
              indexLabels: [1, 2, 3],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
          ],
        },
        {
          title: "Multiply: (k − 1) · 6 = 6",
          body:
            "With `k = 2` each prefix has exactly `k - 1 = 1` allowed next color, so `ways[3] = 1 · 6 = 6`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: ["2", "4", "6"],
              indexLabels: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "1", op: "×", right: "6", result: "6" },
          ],
        },
        {
          title: "Return ways[3] = 6",
          body:
            "The table is complete and `ways[3] = 6` agrees with the enumeration. Each entry costs one addition and one multiplication - O(n) time - but the whole table is kept: O(n) space.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: ["2", "4", "6"],
              indexLabels: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "same-diff",
      name: "Same/diff counters",
      tagline: "Track only two counts: paintings ending in a repeat and paintings ending in a change. O(1) memory.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "same, diff = 0, k",
        "for i in 2..n:",
        "    new_same = diff",
        "    pair_total = same + diff",
        "    new_diff = pair_total * (k - 1)",
        "    same, diff = new_same, new_diff",
        "return same + diff",
      ],
      code: `def num_ways(n, k):
    if n == 0:
        return 0
    same, diff = 0, k
    for i in range(2, n + 1):
        new_same = diff
        pair_total = same + diff
        new_diff = pair_total * (k - 1)
        same, diff = new_same, new_diff
    return same + diff`,
      steps: [
        {
          title: "One post: same = 0, diff = 2",
          body:
            "Classify every painting by its last pair of posts: `same` counts paintings where post i repeats post i-1, `diff` counts paintings where it differs. With one post there is no pair yet, so `same = 0` and all `k = 2` paintings sit in `diff`. Total: 2.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "paintings (i = 1)",
              values: ["0", "1"],
              states: { 0: "visited", 1: "visited" },
              caption: "no previous post - every painting counts as diff",
            },
            {
              kind: "vars",
              items: [
                { name: "same", value: "0" },
                { name: "diff", value: "2" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 2: a repeat copies a change",
          body:
            "To make post 2 repeat post 1, the painting so far must already end in a change - otherwise we would create three equal posts. So `new_same = diff = 2`.\n\nThose 2 paintings are 0 → 00 and 1 → 11.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "paintings (i = 1)",
              values: ["0", "1"],
              states: { 0: "active", 1: "active" },
              caption: "each repeats its color: 00, 11",
            },
            {
              kind: "vars",
              items: [
                { name: "diff", value: "2" },
                { name: "new_same", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: pair_total = 0 + 2 = 2",
          body:
            "For the paintings that end in a change, post 2 may take any of the other colors. First add what can be extended: `same + diff = 0 + 2 = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "same", value: "0" },
                { name: "diff", value: "2" },
                { name: "pair_total", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: new_diff = 2 · 1 = 2",
          body:
            "Each of those 2 prefixes gets one of `k - 1 = 1` different colors: `new_diff = 2 · 1 = 2` - the paintings 01 and 10.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "k − 1", value: "1" },
                { name: "new_diff", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2 done: same = 2, diff = 2",
          body:
            "Assign both counters: `same, diff = 2, 2`. All 4 paintings of two posts are accounted for - 00, 11 repeat and 01, 10 differ - and the total is 4 = k².",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "paintings (i = 2)",
              values: ["00", "11", "01", "10"],
              states: { 0: "compare", 1: "compare", 2: "active", 3: "active" },
              caption: "same: 00, 11 · diff: 01, 10",
            },
            {
              kind: "vars",
              items: [
                { name: "same", value: "2" },
                { name: "diff", value: "2" },
                { name: "total", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: new_same = diff = 2",
          body:
            "Same rule one post later: only the 2 paintings that end in a change may repeat - `01 → 011` and `10 → 100`. So `new_same = 2`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "paintings (i = 2)",
              values: ["00", "11", "01", "10"],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
              caption: "only 01 and 10 may repeat their last color",
            },
            {
              kind: "vars",
              items: [
                { name: "diff", value: "2" },
                { name: "new_same", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: pair_total = 2 + 2 = 4",
          body: "Every valid 2-post painting can be extended with a different color, so add them first: `same + diff = 2 + 2 = 4`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "same", value: "2" },
                { name: "diff", value: "2" },
                { name: "pair_total", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: new_diff = 4 · 1 = 4",
          body:
            "Multiply by the `k - 1 = 1` other colors: `4 · 1 = 4` paintings end in a change - 001, 110, 010 and 101.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "k − 1", value: "1" },
                { name: "new_diff", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3 done: same = 2, diff = 4",
          body:
            "Assign again: `same, diff = 2, 4`. The 6 paintings are exactly the ones the enumeration accepted - same: 011, 100; diff: 001, 110, 010, 101.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "paintings (i = 3)",
              values: ["011", "100", "001", "110", "010", "101"],
              states: { 0: "compare", 1: "compare", 2: "active", 3: "active", 4: "active", 5: "active" },
              caption: "same: 011, 100 · diff: 001, 110, 010, 101",
            },
            {
              kind: "vars",
              items: [
                { name: "same", value: "2" },
                { name: "diff", value: "4" },
                { name: "total", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return same + diff = 6",
          body:
            "The loop ends at i = n: `same + diff = 2 + 4 = 6`. Every post was processed once with a handful of additions - O(n) time - and only two counters ever existed - O(1) space.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "4", result: "6", verdict: "match", verdictText: "final result" },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
