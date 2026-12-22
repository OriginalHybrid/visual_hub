import type { Lesson } from "../../lib/types";

export const tallestBillboard: Lesson = {
  question: 956,
  statement:
    "You are installing a billboard with two steel supports, one on each side, and both supports must have the same height. You have `rods` of different lengths that can be welded together into a support. Choose for each rod whether it joins the left support, the right support, or neither, and return the largest possible common height - 0 if the billboard cannot be supported.",
  example: {
    input: "rods = [1, 2, 3, 6]",
    output: "6",
    explanation: "Weld 1 + 2 + 3 = 6 into one support and use the rod 6 alone for the other - both are height 6.",
  },
  tags: ["Array", "Dynamic Programming", "Meet in the Middle"],
  approaches: [
    {
      id: "three-way-branching",
      name: "Try all 3ⁿ assignments",
      tagline: "Every rod goes left, right, or unused - keep the best leaf where both supports match.",
      time: "O(3ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "def dfs(i, left, right):",
        "    if i == len(rods):",
        "        return left if left == right else 0",
        "    put_left  = dfs(i+1, left + rods[i], right)",
        "    put_right = dfs(i+1, left, right + rods[i])",
        "    skip      = dfs(i+1, left, right)",
        "    return max(put_left, put_right, skip)",
        "return dfs(0, 0, 0)",
      ],
      code: `def tallest_billboard(rods):
    def dfs(i, left, right):
        if i == len(rods):
            return left if left == right else 0
        return max(dfs(i + 1, left + rods[i], right),
                   dfs(i + 1, left, right + rods[i]),
                   dfs(i + 1, left, right))
    return dfs(0, 0, 0)`,
      steps: [
        {
          title: "Three fates per rod",
          body:
            "Each rod can only end up in one of three places: welded into the **left** support, welded into the **right** support, or left unused. That is 3 choices per rod - for these 4 rods, 3⁴ = 81 complete assignments.\n\nThe recursion walks that tree: `dfs(i, left, right)` decides rod `i`, carrying the two running heights.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            { kind: "array", label: "rods", values: [1, 2, 3, 6] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0, left=0, right=0", state: "active" }],
            },
            { kind: "calc", label: "assignments", left: "3", op: "**", right: "4", result: "81" },
          ],
        },
        {
          title: "Rod 1: left, right, or skip",
          body:
            "At the root all three options are open: `0 + 1 = 1` for the left support, `0 + 1 = 1` for the right one, or skip and stay at 0. The recursion tries them in order, so we follow the left branch first.\n\nA frame only finishes once all three children return - then it keeps the largest.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "rods", values: [1, 2, 3, 6], states: { 0: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=1, left=1, right=0", state: "active" },
                { name: "dfs", args: "i=0, left=0, right=0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "left + rod", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Rod 2 onto the left: 1 + 2 = 3",
          body:
            "Still following left branches: the frame at `i = 1` welds rod 2 into its left support, so `left = 1 + 2 = 3` while the right support stays empty.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "rods", values: [1, 2, 3, 6], states: { 0: "visited", 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=2, left=3, right=0", state: "active" },
                { name: "dfs", args: "i=1, left=1, right=0", state: "waiting" },
                { name: "dfs", args: "i=0, left=0, right=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Rod 3 onto the left: 3 + 3 = 6",
          body:
            "One level deeper: `left = 3 + 3 = 6` and the right support still holds nothing. This branch is far from balanced - but rod 6 is next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "rods",
              values: [1, 2, 3, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=3, left=6, right=0", state: "active" },
                { name: "dfs", args: "i=2, left=3, right=0", state: "waiting" },
                { name: "dfs", args: "i=1, left=1, right=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "Rod 6 onto the right: 0 + 6 = 6",
          body:
            "The last rod takes the right branch: `right = 0 + 6 = 6`. Now the two supports would be equal - but that is only known after the comparison at the leaf.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rods",
              values: [1, 2, 3, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=4, left=6, right=6", state: "active" },
                { name: "dfs", args: "i=3, left=6, right=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "6", result: "6" },
          ],
        },
        {
          title: "Leaf: 6 == 6 → 6",
          body:
            "`i == len(rods)` means every rod is decided. The base case compares the supports: `6 == 6` is true, so this leaf returns 6 - a valid billboard of height 6.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=4, left=6, right=6 → 6", state: "returning" }],
            },
            {
              kind: "calc",
              left: "6",
              op: "==",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "equal supports → return 6",
            },
            { kind: "vars", items: [{ name: "best so far", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Unequal leaves score 0",
          body:
            "Most leaves are lopsided - for example all four rods on the left give `1 + 2 + 3 + 6 = 12` against 0. The base case returns 0 there, because a support must be matched.\n\nAfter all 81 leaves the maximum is 6: `1 + 2 + 3` against `6`. Correct, but exponential - the next approaches shrink the state space.",
          pseudoLine: 7,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "rods",
              values: [1, 2, 3, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "calc",
              left: "12",
              op: "==",
              right: "0",
              result: "False",
              verdict: "too-big",
              verdictText: "unequal → 0",
            },
            { kind: "answer", label: "return", value: "6", sub: "1 + 2 + 3 vs 6" },
          ],
        },
      ],
    },
    {
      id: "difference-dp",
      name: "Difference DP",
      tagline: "Only the gap between the supports and the shorter height matter - keep the best shorter height per gap.",
      time: "O(n · S) where S = sum(rods)",
      space: "O(S)",
      pseudocode: [
        "dp = {0: 0}                # difference -> shorter side",
        "for x in rods:",
        "    nxt = dict(dp)        # option: skip x",
        "    for d, short in dp.items():",
        "        nxt[d + x] = max(nxt.get(d + x, 0), short)",
        "        nd = abs(d - x)",
        "        nxt[nd] = max(nxt.get(nd, 0), short + min(d, x))",
        "    dp = nxt",
        "return dp[0]",
      ],
      code: `def tallest_billboard(rods):
    dp = {0: 0}                 # difference -> shorter side
    for x in rods:
        nxt = dict(dp)          # option: skip x
        for d, short in dp.items():
            nxt[d + x] = max(nxt.get(d + x, 0), short)
            nd = abs(d - x)
            nxt[nd] = max(nxt.get(nd, 0), short + min(d, x))
        dp = nxt
    return dp[0]`,
      steps: [
        {
          title: "State: difference → shorter side",
          body:
            "Two supports are fully described by the **difference** `d` between their heights and the height of the **shorter** one. The taller side is then `short + d`.\n\n`dp[d]` keeps the largest shorter side ever seen for each difference. With both supports empty: `dp = {0: 0}`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "dp (difference → shorter)", entries: [{ key: "0", value: "0" }] },
            {
              kind: "vars",
              items: [
                { name: "difference", value: "0" },
                { name: "shorter", value: "0" },
                { name: "taller", value: "0 + 0 = 0" },
              ],
            },
          ],
        },
        {
          title: "x = 1 on the taller side: 0 + 1 = 1",
          body:
            "For each rod there are three options: put it on the **taller** side, on the **shorter** side, or skip it. `nxt = dict(dp)` already covers skipping.\n\nFrom `d = 0, short = 0`: welding 1 onto the taller side gives `d + x = 0 + 1 = 1`, and the shorter side stays 0. Then `nxt[1] = max(0, 0) = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "rods", values: [1, 2, 3, 6], states: { 0: "active" } },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 1 on the shorter side: |0 − 1| = 1",
          body:
            "The other placement: weld 1 onto the shorter side. The new difference is `|0 − 1| = 1` and the shorter side grows by `min(0, 1) = 0`, so `nxt[1] = max(0, 0)` - unchanged.\n\nAfter rod 1: `dp = {0: 0, 1: 0}` - difference 1 with one rod on a side.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "new difference", left: "|0 − 1|", op: "=", right: "1", result: "1" },
            { kind: "calc", label: "shorter grows", left: "0", op: "+", right: "min(0, 1)", result: "0" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 2: |1 − 2| = 1, shorter 0 + 1 = 1",
          body:
            "Now `dp = {0: 0, 1: 0}`. Take `d = 1, short = 0` - sides 1 and 0. Weld 2 onto the shorter side: the new difference is `|1 − 2| = 1` and the shorter side becomes `0 + min(1, 2) = 1`.\n\nSince `1 > nxt[1] = 0`, the map updates to `dp[1] = 1`: sides 2 and 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "rods", values: [1, 2, 3, 6], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "|1 − 2|", op: "=", right: "1", result: "1" },
            { kind: "calc", left: "0", op: "+", right: "min(1, 2)", result: "1" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "0" },
                { key: "3", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 3: |3 − 3| = 0 → dp[0] = 3",
          body:
            "After rod 2 the map contains `d = 3, short = 0`. Weld 3 onto the shorter side: `|3 − 3| = 0` and `0 + min(3, 3) = 3`. Because `3 > nxt[0] = 0`, `dp[0]` becomes 3 - the first balanced billboard: `1 + 2` against `3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "|3 − 3|", op: "=", right: "0", result: "0" },
            { kind: "calc", left: "0", op: "+", right: "min(3, 3)", result: "3" },
            {
              kind: "hash",
              label: "dp (after rod 3)",
              entries: [
                { key: "0", value: "3", state: "found" },
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "0" },
                { key: "4", value: "1" },
                { key: "5", value: "0" },
                { key: "6", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 6: |6 − 6| = 0 → dp[0] = 6",
          body:
            "The last rod is 6. The map holds `d = 6, short = 0` - rods 1, 2, 3 all on one side. Weld 6 onto the shorter side: `|6 − 6| = 0` and `0 + min(6, 6) = 6`.\n\nNow `dp[0] = max(3, 6) = 6`: the balanced height improved from 3 to 6.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rods",
              values: [1, 2, 3, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            { kind: "calc", left: "|6 − 6|", op: "=", right: "0", result: "0" },
            { kind: "calc", left: "0", op: "+", right: "min(6, 6)", result: "6" },
            {
              kind: "hash",
              label: "dp before rod 6 (row read)",
              entries: [{ key: "6", value: "0", state: "muted" }],
            },
            {
              kind: "hash",
              label: "dp after rod 6 (row written)",
              entries: [{ key: "0", value: "6", state: "found" }],
            },
            { kind: "vars", items: [{ name: "dp[0]", value: "max(3, 6) = 6", state: "found" }] },
          ],
        },
        {
          title: "Return dp[0] = 6",
          body:
            "Difference 0 means equal supports, and the stored value is their common height. The answer is 6.\n\nThe map holds at most `sum(rods)` differences and each rod touches each once: O(n · S) time, O(S) space - no 3ⁿ explosion.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n · S) time · O(S) space" }],
        },
      ],
    },
    {
      id: "meet-in-the-middle",
      name: "Meet in the middle",
      tagline: "Run the difference map on each half separately, then merge halves that share a difference.",
      time: "O(n · 3^(n/2))",
      space: "O(3^(n/2))",
      pseudocode: [
        "def best(group):               # difference -> shorter side",
        "    dp = {0: 0}",
        "    for x in group:",
        "        nxt = dict(dp)",
        "        for d, short in dp.items():",
        "            nxt[d + x] = max(nxt.get(d + x, 0), short)",
        "            nxt[abs(d - x)] = max(nxt.get(abs(d - x), 0), short + min(d, x))",
        "        dp = nxt",
        "    return dp",
        "mid = len(rods) // 2",
        "left  = best(rods[:mid])",
        "right = best(rods[mid:])",
        "return max(short + right[d] + d for d, short in left.items() if d in right)",
      ],
      code: `def tallest_billboard(rods):
    def best(group):
        dp = {0: 0}
        for x in group:
            nxt = dict(dp)
            for d, short in dp.items():
                nxt[d + x] = max(nxt.get(d + x, 0), short)
                nxt[abs(d - x)] = max(nxt.get(abs(d - x), 0), short + min(d, x))
            dp = nxt
        return dp

    mid = len(rods) // 2
    left = best(rods[:mid])
    right = best(rods[mid:])
    return max(short + right[d] + d for d, short in left.items() if d in right)`,
      steps: [
        {
          title: "Split into two halves",
          body:
            "The difference DP costs O(n · S). Split the rods in half and run the same map on each half separately - a half explores at most 3^(n/2) assignments instead of 3ⁿ.\n\n`mid = 4 // 2 = 2` → left `[1, 2]`, right `[3, 6]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
            { kind: "array", label: "left half", values: [1, 2], states: { 0: "active", 1: "active" } },
            { kind: "array", label: "right half", values: [3, 6], states: { 0: "active", 1: "active" } },
          ],
        },
        {
          title: "Left half: {0:0, 1:1, 2:0, 3:0}",
          body:
            "Running the inner DP on `[1, 2]`: difference 1 is reached with shorter side 1 (sides 1 and 2), difference 3 with 0 (`1 + 2` on one side), difference 2 with 0.\n\nEvery map stores the **best shorter side** for each difference - the same meaning as in the full DP.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "0" },
                { key: "3", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Right half: |3 − 6| = 3 → right[3] = 3",
          body:
            "Same for `[3, 6]`: after rod 3, `right[3] = 0`. Then rod 6 welded onto the shorter side gives `|3 − 6| = 3` and `0 + min(3, 6) = 3`, so `right[3] = max(0, 3) = 3` - sides 6 and 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "|3 − 6|", op: "=", right: "3", result: "3" },
            { kind: "calc", left: "0", op: "+", right: "min(3, 6)", result: "3" },
            {
              kind: "hash",
              label: "right",
              entries: [
                { key: "0", value: "0" },
                { key: "3", value: "3", state: "found" },
                { key: "6", value: "0" },
                { key: "9", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Merge on a shared difference",
          body:
            "When both halves have difference `d`, arrange left's taller side opposite right's shorter side: the differences cancel. The common height is `short_left + short_right + d`.\n\nCheck `d = 3`: `0 + 3 = 3`, then `3 + 3 = 6`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "shared differences",
              entries: [
                { key: "d = 0", value: "left 0, right 0" },
                { key: "d = 3", value: "left 0, right 3", state: "found" },
              ],
            },
            { kind: "calc", label: "shorter sides", left: "0", op: "+", right: "3", result: "3" },
            { kind: "calc", label: "+ difference", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "d = 0 gives only 0",
          body:
            "The other shared difference is 0: `0 + 0 + 0 = 0`. So the maximum over shared differences is 6.\n\nWhy is merging valid? Each rod belongs to exactly one half, so any pair of half-assignments is a full assignment - and every full assignment splits into two halves with equal differences.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "best", value: "max(0, 6) = 6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body: "The merged maps find the same answer as the full DP, with far less work per half.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "3^(n/2) work per half instead of 3ⁿ",
            },
          ],
        },
      ],
    },
  ],
};
