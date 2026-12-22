import type { Lesson } from "../../lib/types";

export const longestValidObstacleCourse: Lesson = {
  question: 1964,
  statement:
    "You are given an array `obstacles`, where `obstacles[i]` is the height of the i-th obstacle. For every position `i`, a course ending there is a sequence of indices `0 ≤ k0 < k1 < ... < kt = i` whose heights never decrease. Return an array `ans` where `ans[i]` is the length of the longest such course ending at `i`.",
  example: {
    input: "obstacles = [1,2,3,2]",
    output: "[1,2,3,3]",
    explanation:
      "Index 0: [1] → 1. Index 1: [1,2] → 2. Index 2: [1,2,3] → 3. Index 3: [1,2,2] → 3 - reuse the 1 and 2 from indices 0-1, then finish on the last 2.",
  },
  tags: ["Array", "Binary Search", "Binary Indexed Tree"],
  approaches: [
    {
      id: "brute-force-dp",
      name: "Brute force DP",
      tagline: "For each position, try every earlier position as the previous obstacle.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [1] * n",
        "for i in range(n):",
        "    for j in range(i):",
        "        if obstacles[j] <= obstacles[i]:",
        "            dp[i] = max(dp[i], dp[j] + 1)",
        "return dp",
      ],
      code: `def longest_obstacle_course(obstacles):
    dp = [1] * len(obstacles)
    for i in range(len(obstacles)):
        for j in range(i):
            if obstacles[j] <= obstacles[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return dp`,
      steps: [
        {
          title: "Every position starts a course",
          body:
            "`dp[i]` will hold the longest course that **ends** at index `i`. Any single obstacle is already a valid course, so every entry starts at 1.\n\nThen `i` sweeps left to right and `j` revisits everything before it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 1],
              caption: "dp[i] = best course ending at i",
            },
          ],
        },
        {
          title: "i = 1, j = 0: 1 ≤ 2?",
          body:
            "For `i = 1` the only earlier obstacle is `j = 0`. A course ending at `i` can extend one ending at `j` only if the height does not decrease: `obstacles[j] <= obstacles[i]`.\n\n`1 ≤ 2` is true, so this is a legal extension.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "course can extend",
            },
          ],
        },
        {
          title: "dp[1] = max(1, 2) = 2",
          body:
            "The candidate is one more than the course ending at `j`: `dp[0] + 1 = 1 + 1 = 2`. Compare it with the current `dp[1] = 1` and keep the larger.\n\n`dp[1]` becomes 2: the course `[1, 2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "visited", 1: "found" },
              connectors: [{ from: 0, to: 1, label: "extend", tone: "mint" }],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 1, 1],
              states: { 1: "found" },
            },
            { kind: "calc", label: "candidate", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "dp[1]", value: "max(1, 2) = 2", state: "new" }] },
          ],
        },
        {
          title: "i = 2: both earlier heights fit",
          body:
            "Now `i = 2` (height 3) and `j` walks 0 then 1.\n\n`1 ≤ 3` gives candidate `dp[0] + 1 = 2`; `2 ≤ 3` gives candidate `dp[1] + 1 = 3`. Both extensions are legal.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "compare", 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [
                { from: 0, to: 2, label: "1 ≤ 3", tone: "amber" },
                { from: 1, to: 2, label: "2 ≤ 3", tone: "amber" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "1", op: "≤", right: "3", result: "True", verdict: "match" },
            { kind: "calc", left: "2", op: "≤", right: "3", result: "True", verdict: "match" },
          ],
        },
        {
          title: "dp[2] = max(1, 2, 3) = 3",
          body:
            "Keep the best candidate: `max(1, 2, 3) = 3`. The winning course is `[1, 2, 3]`, using indices 0, 1, 2.\n\nThis is where the brute force spends its time - `j` rescanned both earlier positions from scratch.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 3, 1],
              states: { 2: "found" },
            },
            { kind: "calc", left: "max(1, 2, 3)", op: "→", right: "dp[2]", result: "3" },
          ],
        },
        {
          title: "i = 3: j = 0, 1 fit · j = 2 does not",
          body:
            "The last obstacle has height 2. `1 ≤ 2` and `2 ≤ 2` are both true - equal heights are allowed - giving candidates 2 and 3.\n\nBut `3 ≤ 2` is false: the height would drop, so index 2 is rejected.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "compare", 1: "compare", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [
                { from: 0, to: 3, label: "1 ≤ 2", tone: "amber" },
                { from: 1, to: 3, label: "2 ≤ 2", tone: "amber" },
                { from: 2, to: 3, label: "3 > 2", tone: "muted" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "active" },
            },
            { kind: "calc", left: "2", op: "≤", right: "2", result: "True", verdict: "match" },
            { kind: "calc", left: "3", op: "≤", right: "2", result: "False", verdict: "too-big", verdictText: "height would drop" },
          ],
        },
        {
          title: "dp[3] = max(1, 2, 3) = 3",
          body:
            "Best candidate wins again: `dp[3] = 3`, via the course `[1, 2, 2]` (indices 0, 1, 3).\n\nEqual heights mattered here: `2 ≤ 2` let the course grow. The optimal approach will use `bisect_right`, not `bisect_left`, for exactly this reason.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "found" },
              pointers: [{ name: "i", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 3, 3],
              states: { 3: "found" },
            },
            { kind: "calc", left: "max(1, 2, 3)", op: "→", right: "dp[3]", result: "3" },
          ],
        },
        {
          title: "Return [1, 2, 3, 3]",
          body:
            "Every position got the length of its best course. Correct - but for each `i` we rechecked every `j < i`, so the work is n·(n-1)/2 comparisons: O(n²).\n\nFor n = 100,000 that is about 5 billion checks. The next approach remembers earlier results in a tree instead.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The cost",
            text: "dp[j] is recomputed for every pair (i, j). Remembering the best dp per height, instead of rescanning, is what the next approaches do.",
          },
          visual: [
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3, 3]", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "fenwick-prefix-max",
      name: "Fenwick tree (prefix max)",
      tagline: "Compress heights to ranks and keep the best course per rank in a binary indexed tree.",
      time: "O(n log m)",
      space: "O(n)",
      pseudocode: [
        "heights = sorted(set(obstacles))",
        "rank = {h: i + 1 for i, h in enumerate(heights)}",
        "tree = [0] * (len(heights) + 1)",
        "ans = []",
        "for x in obstacles:",
        "    k = rank[x]",
        "    best, i = 0, k",
        "    while i > 0:",
        "        best = max(best, tree[i])",
        "        i -= i & -i",
        "    best += 1",
        "    ans.append(best)",
        "    i = k",
        "    while i <= len(heights):",
        "        tree[i] = max(tree[i], best)",
        "        i += i & -i",
        "return ans",
      ],
      code: `def longest_obstacle_course(obstacles):
    heights = sorted(set(obstacles))
    rank = {h: i + 1 for i, h in enumerate(heights)}
    tree = [0] * (len(heights) + 1)
    ans = []
    for x in obstacles:
        k = rank[x]
        best, i = 0, k
        while i > 0:              # prefix max
            best = max(best, tree[i])
            i -= i & -i
        best += 1
        ans.append(best)
        i = k
        while i <= len(heights):  # publish
            tree[i] = max(tree[i], best)
            i += i & -i
    return ans`,
      steps: [
        {
          title: "Compress the heights",
          body:
            "The recurrence only compares heights - their actual values do not matter. Collect the distinct heights and sort them: `sorted(set([1, 2, 3, 2])) = [1, 2, 3]`.\n\nNow everything lives on ranks 1..m instead of arbitrary numbers, which is what lets a plain array index them.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "array",
              label: "heights",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "m = 3 distinct heights",
            },
          ],
        },
        {
          title: "Rank each height from 1",
          body:
            "Map each height to its 1-based position in the sorted list: `1 → 1`, `2 → 2`, `3 → 3`.\n\nFrom now on `k = rank[x]` is the only thing the tree needs to know about an obstacle.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "2", state: "new" },
                { key: "3", value: "3", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "rank[2]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "tree[i] covers a block of ranks",
          body:
            "A Fenwick tree stores a partial max in every slot. `tree[1]` covers rank 1, `tree[2]` covers ranks 1-2, `tree[3]` covers rank 3 - slot `i` covers `(i - lowbit(i), i]`.\n\nThat is why `i -= i & -i` visits exactly the blocks of a prefix, and `i += i & -i` visits exactly the blocks that contain one rank. Both walks are at most log m long.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 0, 0],
              indexLabels: ["·", "1", "2", "3"],
              states: { 1: "active", 2: "active", 3: "active" },
              caption: "slot 0 unused · tree[2] = max over ranks 1..2",
            },
            {
              kind: "vars",
              items: [
                { name: "tree[1]", value: "covers rank 1" },
                { name: "tree[2]", value: "covers ranks 1-2" },
                { name: "tree[3]", value: "covers rank 3" },
              ],
            },
          ],
        },
        {
          title: "x = 1: query ranks ≤ 1",
          body:
            "First obstacle: `k = rank[1] = 1`. Walk `i = 1 → 0`: read `tree[1] = 0`, so `best = max(0, 0) = 0`.\n\nThe query is done, and the longest course ending at height ≤ 1 has length `best + 1 = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "2" },
                { key: "3", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "tree",
              values: [0, 0, 0, 0],
              indexLabels: ["·", "1", "2", "3"],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "i walk", value: "1 → 0" },
                { name: "best", value: "0" },
                { name: "length", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 1: publish length 1",
          body:
            "Store the answer, then write it into the tree. `i = 1`: `tree[1] = max(0, 1) = 1`; then `i = 2`: `tree[2] = max(0, 1) = 1`; then `i = 4` stops.\n\nWhy touch slot 2? Because `tree[2]` covers ranks 1-2, and rank 1 is inside that range.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 1, 0],
              indexLabels: ["·", "1", "2", "3"],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "ans",
              values: [1],
              states: { 0: "found" },
              caption: "answer for index 0",
            },
            {
              kind: "vars",
              items: [
                { name: "i walk", value: "1 → 2 → 4" },
                { name: "tree[1]", value: "1", state: "new" },
                { name: "tree[2]", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 2: query ranks ≤ 2",
          body:
            "`k = 2`. The walk starts at `i = 2`: `tree[2] = 1` covers ranks 1-2, so `best = max(0, 1) = 1`; then `i -= 2` ends the loop.\n\nLength `best + 1 = 2` - the course `[1, 2]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "active" },
                { key: "3", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 1, 0],
              indexLabels: ["·", "1", "2", "3"],
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "max(0, 1)", op: "→", right: "best", result: "1" },
            { kind: "vars", items: [{ name: "length", value: "2", state: "new" }] },
          ],
        },
        {
          title: "x = 2: publish length 2",
          body:
            "`i = 2`: `tree[2] = max(1, 2) = 2`; the next `i = 4` is past the end.\n\nSlot 2 now says: a course of length 2 can end at height ≤ 2.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 0],
              indexLabels: ["·", "1", "2", "3"],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "ans",
              values: [1, 2],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "i walk", value: "2 → 4" }] },
          ],
        },
        {
          title: "x = 3: query ranks ≤ 3",
          body:
            "`k = 3`. Walk `i = 3 → 2 → 0`: `tree[3] = 0` leaves `best = 0`, then `tree[2] = 2` raises it to 2.\n\nTogether the two blocks cover ranks 1-3, so the length is `2 + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 0],
              indexLabels: ["·", "1", "2", "3"],
              states: { 3: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "max(0, 0)", op: "→", right: "after tree[3]", result: "0" },
            { kind: "calc", left: "max(0, 2)", op: "→", right: "after tree[2]", result: "2" },
            { kind: "vars", items: [{ name: "i walk", value: "3 → 2 → 0" }, { name: "length", value: "3", state: "new" }] },
          ],
        },
        {
          title: "x = 3: publish length 3",
          body:
            "`i = 3`: `tree[3] = max(0, 3) = 3`; `i = 4` stops.\n\nAnswers so far: `[1, 2, 3]`.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3],
              indexLabels: ["·", "1", "2", "3"],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 3],
              states: { 2: "found" },
            },
            { kind: "vars", items: [{ name: "i walk", value: "3 → 4" }] },
          ],
        },
        {
          title: "x = 2 again: query still finds 2",
          body:
            "The last obstacle is 2, so `k = 2`. `tree[2] = 2` is the best course ending at height ≤ 2 - it already includes the height-2 obstacle from index 1.\n\n`best + 1 = 3`: the course `[1, 2, 2]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3],
              indexLabels: ["·", "1", "2", "3"],
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "max(0, 2)", op: "→", right: "best", result: "2" },
            { kind: "vars", items: [{ name: "length", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Publish 3 at rank 2",
          body:
            "`tree[2] = max(2, 3) = 3`. Rank 2 is now the best place to end a course of length 3.\n\nFinal answers: `[1, 2, 3, 3]`.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 3, 3],
              indexLabels: ["·", "1", "2", "3"],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "i walk", value: "2 → 4" }] },
          ],
        },
        {
          title: "Return [1, 2, 3, 3]",
          body:
            "Each obstacle does one query and one update, each O(log m), so the total is O(n log m) - and the tree stores O(m) numbers.\n\nThe same bound is reachable with far less machinery: the next approach keeps just one sorted array.",
          pseudoLine: 17,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "[1, 2, 3, 3]", sub: "O(n log m) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "patience-bisect",
      name: "Patience sorting + bisect",
      tagline: "One sorted array of smallest tails - bisect_right finds each answer in O(log n).",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "tails = []",
        "ans = []",
        "for x in obstacles:",
        "    i = bisect_right(tails, x)",
        "    ans.append(i + 1)",
        "    if i == len(tails):",
        "        tails.append(x)",
        "    else:",
        "        tails[i] = x",
        "return ans",
      ],
      code: `from bisect import bisect_right

def longest_obstacle_course(obstacles):
    tails, ans = [], []
    for x in obstacles:
        i = bisect_right(tails, x)
        ans.append(i + 1)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return ans`,
      steps: [
        {
          title: "tails[k] = smallest tail for length k+1",
          body:
            "`tails[k]` is the **smallest** possible last height of any non-decreasing course of length `k + 1`.\n\nA smaller tail is always better - it can be extended by more future obstacles - so one number per length is enough to summarize everything seen so far.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "tails", value: "[]" },
                { name: "ans", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "x = 1: where does 1 fit?",
          body:
            "For each obstacle, binary search `tails` for the first value **greater than** `x` - that is exactly `bisect_right`.\n\n`tails` is empty, so the position is `i = 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "tails", value: "[]" },
                { name: "i", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0 = len → append",
          body:
            "No tail is greater than 1, so `i == len(tails)`: this obstacle can extend the longest course seen so far, making a new length. Append it.\n\n`tails = [1]`, and the answer for index 0 is `i + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tails",
              values: [1],
              states: { 0: "found" },
              caption: "smallest tail of a length-1 course",
            },
            {
              kind: "array",
              label: "ans",
              values: [1],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "x = 2: 1 ≤ 2, move past",
          body:
            "Search in `tails = [1]`: `1 ≤ 2`, so a length-1 course can still be extended - skip index 0 and `i = 1`.\n\nbisect only ever needs to look at the middle of the range it has not excluded yet.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "array",
              label: "tails",
              values: [1],
              states: { 0: "compare" },
            },
            { kind: "calc", left: "1", op: "≤", right: "2", result: "True", verdictText: "keep looking right" },
            { kind: "vars", items: [{ name: "i", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 1 = len → append",
          body:
            "Again `i == len(tails)`, so append: `tails = [1, 2]`, and `ans[1] = 2`.\n\nRead it as: the longest course ending at index 1 has length 2, and the smallest tail for length 2 is 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tails",
              values: [1, 2],
              states: { 1: "found" },
            },
            {
              kind: "array",
              label: "ans",
              values: [1, 2],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "x = 3: both tails ≤ 3",
          body:
            "`tails = [1, 2]` and `x = 3`: `1 ≤ 3` and `2 ≤ 3`, so both lengths can be extended and the position is `i = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "array",
              label: "tails",
              values: [1, 2],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", left: "2", op: "≤", right: "3", result: "True", verdictText: "keep looking right" },
            { kind: "vars", items: [{ name: "i", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Append 3",
          body:
            "`i == len`, so `tails = [1, 2, 3]` and `ans[2] = 3`.\n\nThree obstacles with increasing heights - every index sets a new record.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tails",
              values: [1, 2, 3],
              states: { 2: "found" },
            },
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 3],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "x = 2: equal 2 still moves right",
          body:
            "The subtle one: `bisect_right` returns the first tail **strictly greater** than 2.\n\n`tails[1] = 2 ≤ 2` → skip it, because equal heights may chain. `tails[2] = 3 > 2` → stop. So `i = 2`.\n\nHad we used `bisect_left`, the equal 2 would have stopped the search one slot early and the answer would be 2, not 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "obstacles",
              values: [1, 2, 3, 2],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "array",
              label: "tails",
              values: [1, 2, 3],
              states: { 1: "compare", 2: "active" },
            },
            { kind: "calc", left: "2", op: "≤", right: "2", result: "True", verdictText: "skip equal" },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdictText: "stop here" },
            { kind: "vars", items: [{ name: "i", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Replace tails[2] = 2",
          body:
            "`i = 2 ≠ len(tails)`, so overwrite instead of append: `tails[2] = 2` → `[1, 2, 2]`.\n\nLowering a tail is safe: it only makes future extensions easier. And `ans[3] = i + 1 = 3` is already recorded.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tails",
              values: [1, 2, 2],
              states: { 2: "found" },
              caption: "same lengths, smaller tails",
            },
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 3, 3],
              states: { 3: "found" },
            },
            { kind: "vars", items: [{ name: "tails[2]", value: "3 → 2", state: "new" }] },
          ],
        },
        {
          title: "Return [1, 2, 3, 3]",
          body:
            "The final answers `[1, 2, 3, 3]` match the example.\n\nEach obstacle costs one binary search over at most `n` tails: O(n log n) time, O(n) space - the same bound as the tree, with a fraction of the code.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ans",
              values: [1, 2, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3, 3]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
