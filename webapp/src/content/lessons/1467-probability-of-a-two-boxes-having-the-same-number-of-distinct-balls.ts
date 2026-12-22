import type { Lesson } from "../../lib/types";

export const twoBoxesSameDistinctBallsProbability: Lesson = {
  question: 1467,
  statement:
    "You have `balls` balls in total, where `balls[i]` is the number of balls of color `i`. All balls are thrown into two boxes at random, each box receiving exactly half of them. Return the probability that both boxes contain the same number of distinct colors.",
  example: {
    input: "balls = [2, 1, 1]",
    output: "0.66667",
    explanation:
      "There are C(4, 2) = 6 equally likely ways to pick 2 of the 4 balls for box 1; in 4 of them both boxes end up with 2 distinct colors.",
  },
  tags: ["Math", "Dynamic Programming", "Combinatorics", "Probability"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Expand every ball, try each half-size subset, compare the two color sets.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "pool = every ball's color          # [0, 0, 1, 2]",
        "total = len(pool), half = total // 2",
        "good = ways = 0",
        "for picked in all half-size index subsets:",
        "    a = set of colors in picked",
        "    b = set of colors not picked",
        "    ways += 1",
        "    if len(a) == len(b):",
        "        good += 1",
        "return good / ways",
      ],
      code: `from itertools import combinations

def get_probability(balls):
    pool = [c for c, n in enumerate(balls) for _ in range(n)]
    total = len(pool)
    half = total // 2
    good = ways = 0
    for picked in combinations(range(total), half):
        a = {pool[i] for i in picked}
        b = {pool[i] for i in range(total) if i not in picked}
        ways += 1
        if len(a) == len(b):
            good += 1
    return good / ways`,
      steps: [
        {
          title: "Expand the counts into 4 balls",
          body:
            "`balls = [2, 1, 1]` is only a summary: 2 balls of color 0, 1 of color 1, 1 of color 2. Flatten it into `pool = [0, 0, 1, 2]` - one entry per physical ball.\n\nEvery set of `half = 2` balls is equally likely to be box A, so there are C(4, 2) = 6 splits to check.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "pool (one entry per ball)",
              values: [0, 0, 1, 2],
              indexLabels: [0, 1, 2, 3],
              caption: "value = color id",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4" },
                { name: "half", value: "2" },
                { name: "ways", value: "0" },
                { name: "good", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Split {0, 1}: 1 vs 2",
          body:
            "Take the first split: balls {0, 1} go to box A. Their colors are {0}, and the leftover balls {2, 3} have colors {1, 2}.\n\nRead the two sets before judging: box A has 1 distinct color, box B has 2.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [0, 0, 1, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted" },
              caption: "solid cells = picked for box A",
            },
            {
              kind: "vars",
              items: [
                { name: "A colors", value: "{0}", state: "active" },
                { name: "B colors", value: "{1, 2}", state: "new" },
                { name: "len(A)", value: "1" },
                { name: "len(B)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "1 ≠ 2 → not counted",
          body:
            "The lengths differ, so this split does not qualify: `good` stays 0 while `ways` becomes 1.\n\nMove on to the next subset.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [0, 0, 1, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "len(A)", value: "1" },
                { name: "len(B)", value: "2" },
                { name: "equal?", value: "no", state: "muted" },
                { name: "ways", value: "1" },
                { name: "good", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Split {0, 2}: 2 vs 2",
          body:
            "Next split: balls {0, 2} → colors {0, 1}; the leftovers {1, 3} → colors {0, 2}.\n\nBoth boxes now show 2 distinct colors.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [0, 0, 1, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "muted", 2: "active", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "A colors", value: "{0, 1}", state: "active" },
                { name: "B colors", value: "{0, 2}", state: "new" },
                { name: "len(A)", value: "2" },
                { name: "len(B)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "2 = 2 → good = 1",
          body:
            "The lengths match, so count it: `good = 1` out of `ways = 2`.\n\nTwo splits checked, one favorable.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(A)", value: "2" },
                { name: "len(B)", value: "2" },
                { name: "equal?", value: "yes", state: "found" },
                { name: "ways", value: "2" },
                { name: "good", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Last split {2, 3}: 2 vs 1",
          body:
            "Last split: balls {2, 3} → colors {1, 2}, while box B keeps {0, 0} → 1 distinct color.\n\n2 versus 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [0, 0, 1, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "A colors", value: "{1, 2}", state: "active" },
                { name: "B colors", value: "{0}", state: "new" },
                { name: "len(A)", value: "2" },
                { name: "len(B)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Tally: 4 of 6",
          body:
            "2 ≠ 1 → rejected. The full tally is `ways = 6` and `good = 4` - exactly the splits that give each box one red and one non-red ball.\n\n`4 / 6 = 0.66667`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "every split",
              entries: [
                { key: "{0, 1}", value: "1 vs 2", state: "muted" },
                { key: "{0, 2}", value: "2 vs 2", state: "found" },
                { key: "{0, 3}", value: "2 vs 2", state: "found" },
                { key: "{1, 2}", value: "2 vs 2", state: "found" },
                { key: "{1, 3}", value: "2 vs 2", state: "found" },
                { key: "{2, 3}", value: "2 vs 1", state: "muted" },
              ],
            },
            { kind: "calc", label: "probability", left: "4", op: "/", right: "6", result: "0.66667" },
            { kind: "answer", label: "return", value: "0.66667", sub: "4 favorable splits out of 6" },
          ],
        },
      ],
    },
    {
      id: "recursive-color-choices",
      name: "Recursive color choices",
      tagline: "Decide how many balls of each color go to box A, multiplying binomial weights.",
      time: "O(k · ∏ (balls[i] + 1))",
      space: "O(k)",
      pseudocode: [
        "total = sum(balls), half = total // 2",
        "good = 0",
        "dfs(color, in_a, da, db, ways):",
        "    if color == len(balls):",
        "        if in_a == half and da == db: good += ways",
        "        return",
        "    n = balls[color]",
        "    for k in 0..n:                # k balls of this color go to A",
        "        if in_a + k > half: break",
        "        dfs(color + 1, in_a + k,",
        "            da + (k > 0), db + (k < n),",
        "            ways * C(n, k))",
        "dfs(0, 0, 0, 0, 1)",
        "return good / C(total, half)",
      ],
      code: `from math import comb

def get_probability(balls):
    total = sum(balls)
    half = total // 2
    good = 0

    def dfs(color, in_a, da, db, ways):
        nonlocal good
        if color == len(balls):
            if in_a == half and da == db:
                good += ways
            return
        n = balls[color]
        for k in range(n + 1):          # k balls of this color go to A
            if in_a + k > half:
                break
            dfs(color + 1, in_a + k,
                da + (k > 0), db + (k < n),
                ways * comb(n, k))

    dfs(0, 0, 0, 0, 1)
    return good / comb(total, half)`,
      steps: [
        {
          title: "Start dfs(0, 0, 0, 0, 1)",
          body:
            "Choose color by color how many balls go to box A instead of picking individual balls. Taking `k` of the `n` balls of one color can happen in C(n, k) ways, so each branch carries a weight.\n\nStart empty: `in_a = 0` balls in A, distinct counts `da = db = 0`, `ways = 1`. We need `in_a = half = 2` at the end.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "balls (count per color)",
              values: [2, 1, 1],
              pointers: [{ name: "color", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0)", args: "in_a=0 da=0 db=0 ways=1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "half", value: "2" }, { name: "good", value: "0" }] },
          ],
        },
        {
          title: "Color 0, k = 1: weight 2",
          body:
            "Color 0 has `n = 2` balls, so `k` can be 0, 1 or 2. Try `k = 1`: one red ball goes to each box.\n\nThere are C(2, 1) = 2 ways to do that, so `ways = 1 × 2 = 2`. Box A gains a ball (`in_a = 1`) and a color (`da = 1`); box B also sees red (`db = 1`).",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [2, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "color", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "in_a=1 da=1 db=1 ways=2", state: "active" },
                { name: "dfs(0)", args: "k = 1 chosen", state: "waiting" },
              ],
            },
            { kind: "calc", label: "ways × C(2, 1)", left: "1", op: "×", right: "2", result: "2" },
          ],
        },
        {
          title: "Color 1, k = 1: A is full",
          body:
            "Next color, `n = 1`. With `k = 1` the green ball joins A: `in_a = 2 = half` and `da = 2`, while `db` stays 1. C(1, 1) = 1 leaves `ways = 2`.\n\nOne color is left.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [2, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "color", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "in_a=2 da=2 db=1 ways=2", state: "active" },
                { name: "dfs(1)", args: "k = 1 chosen", state: "waiting" },
                { name: "dfs(0)", args: "k = 1 chosen", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "in_a", value: "2" },
                { name: "da", value: "2" },
                { name: "db", value: "1" },
                { name: "ways", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Leaf check passes: good = 2",
          body:
            "Last color: `k = 0` sends blue to B, so `db` becomes 2. Now `color == 3` - a leaf - and the check is `in_a == half and da == db` → `2 == 2 and 2 == 2`.\n\nBoth hold, so `good += ways` → `good = 2`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "color", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "leaf: in_a=2 da=2 db=2", state: "returning" },
                { name: "dfs(2)", args: "k = 0 chosen", state: "waiting" },
                { name: "dfs(1)", args: "k = 1 chosen", state: "waiting" },
                { name: "dfs(0)", args: "k = 1 chosen", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "in_a", value: "2", state: "found" },
                { name: "half", value: "2" },
                { name: "da", value: "2", state: "found" },
                { name: "db", value: "2", state: "found" },
                { name: "good", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "k = 1 overflows → break",
          body:
            "Back in the color-2 frame, the loop tries `k = 1`: `in_a + k = 3` exceeds `half = 2`, so the guard breaks immediately.\n\nNothing below this branch is explored.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "trying k = 1", state: "active" },
                { name: "dfs(1)", args: "k = 1 chosen", state: "waiting" },
                { name: "dfs(0)", args: "k = 1 chosen", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "in_a + k",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > half 2 → break",
            },
          ],
        },
        {
          title: "Color 1, k = 0: db = 2",
          body:
            "Back at color 1, try `k = 0`: green stays in B, so `db` becomes 2 while `da` stays 1. C(1, 0) = 1 keeps `ways = 2`.\n\nBox A still has only 1 ball - blue can complete it.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [2, 1, 1],
              states: { 0: "visited", 1: "active", 2: "muted" },
              pointers: [{ name: "color", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "in_a=1 da=1 db=2 ways=2", state: "active" },
                { name: "dfs(1)", args: "k = 0 chosen", state: "waiting" },
                { name: "dfs(0)", args: "k = 1 chosen", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "in_a", value: "1" },
                { name: "da", value: "1" },
                { name: "db", value: "2" },
                { name: "ways", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Blue to A: good = 4",
          body:
            "Blue with `k = 1`: `in_a = 2`, `da = 2`, `db = 2` - the leaf check passes again.\n\n`good` grows by the 2 ways of this branch: `good = 4`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "leaf: in_a=2 da=2 db=2", state: "returning" },
                { name: "dfs(2)", args: "k = 1 chosen", state: "waiting" },
                { name: "dfs(1)", args: "k = 0 chosen", state: "waiting" },
                { name: "dfs(0)", args: "k = 1 chosen", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "good",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "another balanced split",
            },
            { kind: "vars", items: [{ name: "good", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Unbalanced branch rejected",
          body:
            "Not every branch is balanced. Take color 0 with `k = 2`: both reds go to A, so `in_a = 2`, `da = 1`, `db = 0`, `ways = 1`. Green `k = 0` and blue `k = 0` each add to `db`, ending at 2.\n\nAt the leaf: `in_a = 2` passes, but `da = 1 ≠ db = 2` - rejected.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "leaf: in_a=2 da=1 db=2", state: "returning" },
                { name: "dfs(2)", args: "k = 0 chosen", state: "waiting" },
                { name: "dfs(1)", args: "k = 0 chosen", state: "waiting" },
                { name: "dfs(0)", args: "k = 2 chosen", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "in_a", value: "2" },
                { name: "da", value: "1", state: "muted" },
                { name: "db", value: "2", state: "muted" },
                { name: "good", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Finish: 4 / 6 = 0.66667",
          body:
            "All branches explored or pruned: `good = 4` favorable splits out of C(4, 2) = 6 equally likely ones.\n\nThe recursion visits color-count vectors instead of individual balls, but the count is the same.",
          pseudoLine: 14,
          codeLine: 23,
          visual: [
            { kind: "calc", label: "probability", left: "4", op: "/", right: "6", result: "0.66667" },
            { kind: "answer", label: "return", value: "0.66667", sub: "good / C(total, half)" },
          ],
        },
      ],
    },
    {
      id: "dp",
      name: "DP over states",
      tagline: "Merge branches with the same state: balls placed in A and the distinct-color difference.",
      time: "O(k² · n²)",
      space: "O(k · n)",
      pseudocode: [
        "total = sum(balls), half = total // 2",
        "dp = {(0, 0): 1}            # (balls in A, distinct diff) -> ways",
        "for n in balls:",
        "    new_dp = empty map",
        "    for (in_a, diff), ways in dp:",
        "        for k in 0..n:                  # k balls of this color go to A",
        "            if in_a + k > half: break",
        "            delta = (k > 0) - (k < n)",
        "            new_dp[in_a + k, diff + delta] += ways * C(n, k)",
        "    dp = new_dp",
        "return dp[(half, 0)] / C(total, half)",
      ],
      code: `from collections import defaultdict
from math import comb

def get_probability(balls):
    total = sum(balls)
    half = total // 2
    dp = {(0, 0): 1}          # (balls in A, distinct diff) -> ways
    for n in balls:
        new_dp = defaultdict(int)
        for (in_a, diff), ways in dp.items():
            for k in range(n + 1):        # k balls of this color go to A
                if in_a + k > half:
                    break
                delta = (k > 0) - (k < n)
                new_dp[in_a + k, diff + delta] += ways * comb(n, k)
        dp = new_dp
    return dp.get((half, 0), 0) / comb(total, half)`,
      steps: [
        {
          title: "State = (balls in A, diff)",
          body:
            "The previous approaches count the same splits over and over in different orders. DP merges them: a state is `(in_a, diff)` - balls in box A and distinct(A) − distinct(B) - and its value counts the ways to reach it.\n\nBefore any ball, only `(0, 0): 1` exists. With `half = 2`, a split is balanced exactly when it ends in `(2, 0)`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "array", label: "balls", values: [2, 1, 1] },
            { kind: "hash", label: "dp", entries: [{ key: "(0, 0)", value: "1 way" }] },
            {
              kind: "vars",
              items: [
                { name: "half", value: "2" },
                { name: "target state", value: "(2, 0)" },
              ],
            },
          ],
        },
        {
          title: "How one color shifts diff",
          body:
            "When `k` of a color's `n` balls go to A, that color changes `diff` by `(k > 0) - (k < n)`:\n\n`k = 0` puts every ball in B → −1; `0 < k < n` puts at least one in each box → 0; `k = n` puts every ball in A → +1.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              label: "delta for one color",
              items: [
                { name: "k = 0", value: "delta = -1", state: "muted" },
                { name: "0 < k < n", value: "delta = 0" },
                { name: "k = n", value: "delta = +1", state: "new" },
              ],
            },
            {
              kind: "vars",
              label: "meaning",
              items: [
                { name: "all to B", value: "B gains a color" },
                { name: "split", value: "both gain it" },
                { name: "all to A", value: "A gains a color" },
              ],
            },
          ],
        },
        {
          title: "Color 0 fans out to 3 rows",
          body:
            "Color 0: `n = 2`, so `k = 0, 1, 2` with weights C(2, k) = 1, 2, 1. From `(0, 0): 1` the rows `(0, -1): 1`, `(1, 0): 2` and `(2, 1): 1` appear.\n\nThe middle row doubles: two ways to choose which red ball goes where.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [2, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "color", index: 0 }],
            },
            {
              kind: "hash",
              label: "dp after color 0",
              entries: [
                { key: "(0, -1)", value: "1 way", state: "new" },
                { key: "(1, 0)", value: "2 ways", state: "new" },
                { key: "(2, 1)", value: "1 way", state: "new" },
              ],
            },
            { kind: "calc", label: "ways × C(2, 1)", left: "1", op: "×", right: "2", result: "2" },
          ],
        },
        {
          title: "Color 1: each row splits",
          body:
            "Color 1: `n = 1`, so each row splits with delta -1 (`k = 0`) or +1 (`k = 1`), both weight 1.\n\nThe new table is `(0, -2): 1`, `(1, -1): 2`, `(1, 0): 1`, `(2, 1): 2`, `(2, 0): 1` - the 2 ways of `(1, 0)` flow into `(2, 1)`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "balls",
              values: [2, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "color", index: 1 }],
            },
            {
              kind: "hash",
              label: "dp after color 1",
              entries: [
                { key: "(0, -2)", value: "1 way" },
                { key: "(1, -1)", value: "2 ways" },
                { key: "(1, 0)", value: "1 way" },
                { key: "(2, 1)", value: "2 ways" },
                { key: "(2, 0)", value: "1 way" },
              ],
            },
          ],
        },
        {
          title: "(2, 0) collects 2 + 2 = 4",
          body:
            "Color 2: two parents reach the target row. `(1, -1)` with `k = 1` has delta +1 and sends 2 ways; `(2, 1)` with `k = 0` has delta -1 and sends 2 ways.\n\n`2 + 2 = 4` ways end balanced - the branches finally merge.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "dp rows feeding (2, 0)",
              entries: [
                { key: "(1, -1) + k=1", value: "2 ways", state: "active" },
                { key: "(2, 1) + k=0", value: "2 ways", state: "active" },
                { key: "(2, 0)", value: "4 ways", state: "found" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "balanced ways" },
          ],
        },
        {
          title: "Divide by C(4, 2) = 6",
          body:
            "The denominator is the number of equally likely ways to fill box A: choose 2 of 4 balls → `C(4, 2) = 6`. Sanity check: rows with `in_a = 2` hold `4 + 1 + 1 = 6`, so nothing was lost to pruning.\n\n`dp[(2, 0)] / 6 = 4 / 6 = 0.66667`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "final dp (target found)",
              entries: [
                { key: "(0, -3)", value: "1 way", state: "muted" },
                { key: "(1, -2)", value: "2 ways", state: "muted" },
                { key: "(1, -1)", value: "2 ways", state: "muted" },
                { key: "(2, -1)", value: "1 way", state: "muted" },
                { key: "(2, 0)", value: "4 ways", state: "found" },
                { key: "(2, 1)", value: "1 way", state: "muted" },
              ],
            },
            { kind: "calc", label: "probability", left: "4", op: "/", right: "6", result: "0.66667" },
            { kind: "answer", label: "return", value: "0.66667", sub: "dp[(2, 0)] / C(4, 2)" },
          ],
        },
      ],
    },
  ],
};
