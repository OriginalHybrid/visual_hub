import type { Lesson } from "../../lib/types";

export const divideChocolate: Lesson = {
  question: 1231,
  statement:
    "You have a chocolate bar made of `sweetness.length` pieces in a row, where `sweetness[i]` is the sweetness of the i-th piece. Share it with `k` friends: make `k` cuts to split the bar into `k + 1` contiguous pieces, and you keep the piece with the smallest total sweetness. Return the maximum sweetness you can guarantee.",
  example: {
    input: "sweetness = [1,2,3,4,5,6,7,8,9], k = 5",
    output: "6",
    explanation: "Cut into [1,2,3] [4,5] [6] [7] [8] [9] - the smallest piece is 6. No plan gets all 6 pieces to 7.",
  },
  tags: ["Array", "Binary Search", "Dynamic Programming"],
  approaches: [
    {
      id: "all-cut-plans",
      name: "Try every cut plan",
      tagline: "Choose k of the n-1 gaps, score each plan by its smallest piece, keep the best score.",
      time: "O(C(n-1, k) · n)",
      space: "O(k)",
      pseudocode: [
        "best = 0",
        "for cuts in combinations(1 .. n-1, k):",
        "    prev, min_piece = 0, infinity",
        "    for c in cuts + (n,):",
        "        piece = sum(sweetness[prev:c])",
        "        min_piece = min(min_piece, piece)",
        "        prev = c",
        "    best = max(best, min_piece)",
        "return best",
      ],
      code: `from itertools import combinations
def maximize_sweetness(sweetness, k):
    n, best = len(sweetness), 0
    for cuts in combinations(range(1, n), k):
        prev, min_piece = 0, float("inf")
        for c in cuts + (n,):
            piece = sum(sweetness[prev:c])
            min_piece = min(min_piece, piece)
            prev = c
        best = max(best, min_piece)
    return best`,
      steps: [
        {
          title: "5 cuts among 8 gaps",
          body:
            "A bar of 9 pieces has 8 gaps between neighbours, and we place exactly `k = 5` cuts - C(8, 5) = 56 different plans. The brute force tries every one and keeps the best smallest piece.\n\n`best` starts at 0. This approach traces the official bar `[1..9]` with `k = 5`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sweetness",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active", 7: "active", 8: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "k", value: "5" },
                { name: "plans", value: "56" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Plan 1: cut after 1, 2, 3, 4, 5",
          body:
            "The first plan cuts right after the first five pieces: pieces are `[1] [2] [3] [4] [5] [6..9]`. The last piece is `6+7+8+9 = 30`.\n\nThe sweetness you keep is the **smallest** piece, here 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sweetness",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
              caption: "green = a cut is made after this piece",
            },
            {
              kind: "hash",
              label: "pieces",
              entries: [
                { key: "piece 1", value: "1", state: "found" },
                { key: "piece 2", value: "2" },
                { key: "piece 3", value: "3" },
                { key: "piece 4", value: "4" },
                { key: "piece 5", value: "5" },
                { key: "piece 6", value: "6+7+8+9 = 30" },
              ],
            },
            { kind: "vars", items: [{ name: "min_piece", value: "1" }] },
          ],
        },
        {
          title: "Score 1 → best = 1",
          body: "`min_piece = 1`, so `best = max(0, 1) = 1`. A weak plan - the tiny first pieces drag the minimum down.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "min_piece", value: "1" }, { name: "best", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Plan 2: cut after 4, 5, 6, 7, 8",
          body:
            "Pieces: `[1..4] = 10, [5], [6], [7], [8], [9]`. The smallest piece is 5 - much better.\n\n`best = max(1, 5) = 5`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sweetness",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "visited" },
            },
            {
              kind: "hash",
              label: "pieces",
              entries: [
                { key: "piece 1", value: "1+2+3+4 = 10" },
                { key: "piece 2", value: "5", state: "found" },
                { key: "piece 3", value: "6" },
                { key: "piece 4", value: "7" },
                { key: "piece 5", value: "8" },
                { key: "piece 6", value: "9" },
              ],
            },
            { kind: "vars", items: [{ name: "min_piece", value: "5" }, { name: "best", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Plan 3: cut after 3, 5, 6, 7, 8",
          body:
            "Pieces: `[1..3] = 6, [4,5] = 9, [6], [7], [8], [9]`. The smallest piece is 6, so `best = max(5, 6) = 6`.\n\nNo plan does better - every attempt at a piece of 7 or more leaves too few pieces - but only the exhaustive loop can claim that. It returns 6 after all 56 plans.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sweetness",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "visited", 4: "found", 5: "found", 6: "found", 7: "found", 8: "visited" },
            },
            {
              kind: "hash",
              label: "pieces",
              entries: [
                { key: "piece 1", value: "1+2+3 = 6", state: "found" },
                { key: "piece 2", value: "4+5 = 9" },
                { key: "piece 3", value: "6" },
                { key: "piece 4", value: "7" },
                { key: "piece 5", value: "8" },
                { key: "piece 6", value: "9" },
              ],
            },
            { kind: "vars", items: [{ name: "min_piece", value: "6" }, { name: "best", value: "6", state: "active" }] },
          ],
        },
        {
          title: "All 56 plans checked",
          body:
            "The loop ends and `best = 6` is returned. Correct but expensive: the number of plans explodes as the bar grows.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "C(8, 5) = 56 plans checked" }],
        },
      ],
    },
    {
      id: "dp-cut-positions",
      name: "DP over pieces and bars",
      tagline: "dp[i] = best smallest piece when the first i bars are split into c pieces. Try every last cut.",
      time: "O(k · n²)",
      space: "O(n)",
      pseudocode: [
        "prefix[i] = sweetness[0] + ... + sweetness[i-1]",
        "dp[i] = prefix[i]                 # one piece: best min = whole prefix",
        "for c in 2 .. k+1:",
        "    for i in c .. n:",
        "        new[i] = max(min(dp[j], prefix[i] - prefix[j]) for j in c-1 .. i-1)",
        "    dp = new",
        "return dp[n]",
      ],
      code: `def maximize_sweetness(sweetness, k):
    n, pieces = len(sweetness), k + 1
    prefix = [0]
    for s in sweetness:
        prefix.append(prefix[-1] + s)
    dp = prefix[:]
    for c in range(2, pieces + 1):
        new = [0] * (n + 1)
        for i in range(c, n + 1):
            for j in range(c - 1, i):
                new[i] = max(new[i], min(dp[j], prefix[i] - prefix[j]))
        dp = new
    return dp[n]`,
      steps: [
        {
          title: "Prefix sums first",
          body:
            "`prefix[i]` is the sweetness of the first `i` pieces, so any piece is a difference `prefix[r] - prefix[l]`. For `[1, 2, 3, 4, 5]`: `[0, 1, 3, 6, 10, 15]`.\n\nWe use this smaller bar so the table fits on screen - the official bar works exactly the same way.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sweetness",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 3, 6, 10, 15],
              indexLabels: ["i=0", "i=1", "i=2", "i=3", "i=4", "i=5"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              caption: "prefix[i] = sweetness of the first i bars",
            },
          ],
        },
        {
          title: "One piece: dp = prefix",
          body:
            "With a single piece the minimum is simply the whole prefix: `dp[i] = prefix[i]`. That is row 1 of the table.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp (1 piece)",
              values: [0, 1, 3, 6, 10, 15],
              indexLabels: ["i=0", "i=1", "i=2", "i=3", "i=4", "i=5"],
            },
          ],
        },
        {
          title: "Two pieces, i = 4: try every last cut",
          body:
            "For `i = 4` bars and 2 pieces, the last piece starts at some `j`: the left part scores `dp[j]`, the right part is `prefix[4] - prefix[j]`, and the plan is worth the smaller of the two. Keep the best `j`.\n\n`j = 1`: min(1, 9) = 1 · `j = 2`: min(3, 7) = 3 · `j = 3`: min(6, 4) = 4.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp (1 piece)",
              values: [0, 1, 3, 6, 10],
              indexLabels: ["i=0", "i=1", "i=2", "i=3", "i=4"],
              states: { 4: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j = 1", value: "min(1, 10-1) = 1" },
                { name: "j = 2", value: "min(3, 10-3) = 3" },
                { name: "j = 3", value: "min(6, 10-6) = 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Row 2 complete: [0, 0, 1, 3, 4, 6]",
          body:
            "Repeating for every `i` gives the whole row for 2 pieces. Notice `dp[5] = 6`: two pieces of the first 5 bars can guarantee a minimum of 6 - split `[1..3]` and `[4,5]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp (2 pieces)",
              values: [0, 0, 1, 3, 4, 6],
              indexLabels: ["i=0", "i=1", "i=2", "i=3", "i=4", "i=5"],
              states: { 5: "found" },
            },
          ],
        },
        {
          title: "Three pieces, i = 5",
          body:
            "Now `c = 3` pieces over all 5 bars. The last cut `j` splits into `dp[j]` (2 pieces of the first j bars) and `prefix[5] - prefix[j]`:\n\n`j = 2`: min(1, 12) = 1 · `j = 3`: min(3, 9) = 3 · `j = 4`: min(4, 5) = 4 → best 4.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp (2 pieces)",
              values: [0, 0, 1, 3, 4, 6],
              indexLabels: ["i=0", "i=1", "i=2", "i=3", "i=4", "i=5"],
              states: { 5: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j = 2", value: "min(1, 15-3) = 1" },
                { name: "j = 3", value: "min(3, 15-6) = 3" },
                { name: "j = 4", value: "min(4, 15-10) = 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return dp[5] = 4",
          body:
            "The last row is `[0, 0, 0, 1, 3, 4]`, so `dp[5] = 4` - the best split is `[1,2,3] [4] [5]`, whose smallest piece is 4.\n\nThe same table on the official bar ends at `dp[9] = 6` after 6 rows: it computes the optimum directly, but costs `O(k · n²)`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "for [1,2,3,4,5], k = 2 · official bar gives 6" }],
        },
      ],
    },
    {
      id: "binary-search-greedy",
      name: "Binary search on the minimum piece",
      tagline: "Guess a minimum x; a greedy scan says whether k cuts are possible. Narrow the range until it locks.",
      time: "O(n log(sum))",
      space: "O(1)",
      pseudocode: [
        "left, right = min(sweetness), sum(sweetness) // (k + 1)",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    pieces, cur = 0, 0",
        "    for s in sweetness:",
        "        cur += s",
        "        if cur >= mid: pieces += 1; cur = 0",
        "    if pieces >= k + 1: left = mid + 1",
        "    else: right = mid - 1",
        "return right",
      ],
      code: `def maximize_sweetness(sweetness, k):
    def can(x):
        pieces, cur = 0, 0
        for s in sweetness:
            cur += s
            if cur >= x:
                pieces += 1
                cur = 0
        return pieces >= k + 1
    left, right = min(sweetness), sum(sweetness) // (k + 1)
    while left <= right:
        mid = (left + right) // 2
        if can(mid):
            left = mid + 1
        else:
            right = mid - 1
    return right`,
      steps: [
        {
          title: "Bounds: 1 to 7",
          body:
            "Every piece contains at least one bar, so the smallest piece is at least `min(sweetness) = 1`. And the smallest of `k + 1` pieces cannot exceed their average: `45 / 6 = 7.5` → at most 7.\n\nThe answer lives in `[1, 7]` - that range is what we binary search.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sweetness",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active", 7: "active", 8: "active" },
            },
            { kind: "calc", left: "45", op: "//", right: "6", result: "7" },
            { kind: "vars", items: [{ name: "left", value: "1" }, { name: "right", value: "7" }] },
          ],
        },
        {
          title: "mid = (1 + 7) // 2 = 4",
          body: "Probe the middle of the range. `can(4)` will tell us whether 6 pieces of at least 4 are possible.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [{ kind: "calc", left: "(1 + 7)", op: "//", right: "2", result: "4" }],
        },
        {
          title: "Greedy check x = 4: 7 pieces",
          body:
            "Walk the bar and cut as soon as the running piece reaches 4: `[1,2,3] = 6` cut, `[4]` cut, `[5]` cut, `[6]` cut, `[7]` cut, `[8]` cut, `[9]` cut.\n\n7 pieces ≥ 6 needed, so 4 is achievable.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sweetness",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
              caption: "green = the greedy closes a piece here",
            },
            { kind: "vars", items: [{ name: "x", value: "4" }, { name: "pieces", value: "7" }, { name: "need", value: "6" }] },
          ],
        },
        {
          title: "7 ≥ 6 → raise left to 5",
          body: "`can(4)` is true, so some answer ≥ 4 exists - discard the lower half: `left = 5`. The range is now `[5, 7]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [{ kind: "vars", items: [{ name: "left", value: "5", state: "active" }, { name: "right", value: "7" }] }],
        },
        {
          title: "mid = (5 + 7) // 2 = 6",
          body: "Probe 6 next: `12 // 2 = 6`.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [{ kind: "calc", left: "(5 + 7)", op: "//", right: "2", result: "6" }],
        },
        {
          title: "Greedy check x = 6: 6 pieces",
          body:
            "Cut when the running piece reaches 6: `[1,2,3] = 6` cut, `[4,5] = 9` cut, `[6]`, `[7]`, `[8]`, `[9]` - exactly 6 pieces.\n\n6 ≥ 6, so 6 is achievable.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sweetness",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "visited", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
              caption: "green = the greedy closes a piece here",
            },
            { kind: "vars", items: [{ name: "x", value: "6" }, { name: "pieces", value: "6" }, { name: "need", value: "6" }] },
          ],
        },
        {
          title: "6 ≥ 6 → raise left to 7",
          body: "`can(6)` is true: `left = 7`. The range shrinks to `[7, 7]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [{ kind: "vars", items: [{ name: "left", value: "7", state: "active" }, { name: "right", value: "7" }] }],
        },
        {
          title: "mid = (7 + 7) // 2 = 7",
          body: "The last probe: `14 // 2 = 7`.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [{ kind: "calc", left: "(7 + 7)", op: "//", right: "2", result: "7" }],
        },
        {
          title: "Greedy check x = 7: only 5 pieces",
          body:
            "`[1,2,3,4] = 10` cut, `[5,6] = 11` cut, `[7]`, `[8]`, `[9]` - only 5 pieces. Greedy cuts as early as possible, so if even it cannot reach 6, nobody can: 7 is impossible.",
          pseudoLine: 7,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why greedy is enough",
            text: "Making each piece as small as allowed leaves the most bars for later pieces. If greedy gets fewer than k+1 pieces, every other plan does too.",
          },
          visual: [
            {
              kind: "array",
              label: "sweetness",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "visited", 5: "found", 6: "found", 7: "found", 8: "found" },
              caption: "green = the greedy closes a piece here",
            },
            { kind: "vars", items: [{ name: "x", value: "7" }, { name: "pieces", value: "5" }, { name: "need", value: "6" }] },
          ],
        },
        {
          title: "5 < 6 → lower right to 6",
          body: "`can(7)` is false: `right = 6`. Now `left = 7 > right = 6`, so the loop stops.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [{ kind: "vars", items: [{ name: "left", value: "7" }, { name: "right", value: "6", state: "active" }] }],
        },
        {
          title: "Return right = 6",
          body:
            "`right` holds the largest value that passed the check - the maximum guaranteed sweetness.\n\nEach check scans the bar once and the range halves each time: `O(n log(sum))`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n log(sum)) time · O(1) space" }],
        },
      ],
    },
  ],
};
