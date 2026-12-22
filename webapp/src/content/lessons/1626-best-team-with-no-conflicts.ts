import type { Lesson } from "../../lib/types";

export const bestTeamWithNoConflicts: Lesson = {
  question: 1626,
  statement:
    "You are the manager of a basketball team. Each player has a `scores[i]` and an `ages[i]`. Pick a team with the maximum total score and no conflicts, where a conflict exists if a younger player has a strictly higher score than an older player. Players of the same age never conflict.",
  example: {
    input: "scores = [4,5,6,5], ages = [2,1,2,1]",
    output: "16",
    explanation:
      "Players 1, 2 and 3 form a team with scores 5 + 6 + 5 = 16: the two age-1 players tie on age, and the older age-2 player has the higher score.",
  },
  tags: ["Array", "Dynamic Programming", "Sorting"],
  approaches: [
    {
      id: "brute",
      name: "Brute force subsets",
      tagline: "Try every possible team, throw away the ones with a conflict, keep the best sum.",
      time: "O(2ⁿ · n²)",
      space: "O(n)",
      pseudocode: [
        "n, best = len(scores), 0",
        "for mask in 0 .. 2^n - 1:",
        "    team = players whose bit is set in mask",
        "    ok = True",
        "    for each pair (i, j) in team:",
        "        if ages[i] < ages[j] and scores[i] > scores[j]:",
        "            ok = False",
        "    if ok:",
        "        best = max(best, sum of team scores)",
        "return best",
      ],
      code: `def best_team_score(scores, ages):
    n, best = len(scores), 0
    for mask in range(1 << n):
        team = [i for i in range(n) if mask >> i & 1]
        ok = True
        for i in team:
            for j in team:
                if ages[i] < ages[j] and scores[i] > scores[j]:
                    ok = False
        if ok:
            best = max(best, sum(scores[i] for i in team))
    return best`,
      steps: [
        {
          title: "2^4 = 16 teams to try",
          body:
            "With 4 players there are 2⁴ = 16 possible teams - every subset of players. The outer loop walks the bitmasks `0000` to `1111`; bit `i` set means player `i` is on the team.\n\nFor each mask we check the team for conflicts and keep the best valid total.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "scores", values: [4, 5, 6, 5] },
            { kind: "array", label: "ages", values: [2, 1, 2, 1] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "masks", value: "16" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Conflict: players 0 and 1",
          body:
            "A conflict exists when a younger player has a strictly higher score than an older one. Player 0 is 2 years old with score 4; player 1 is 1 year old with score 5.\n\nPlayer 1 is younger **and** scores more (5 > 4), so this pair conflicts - any team containing both is invalid.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "conflicts",
              rows: [
                [0, 1, 0, 1],
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [1, 0, 0, 0],
              ],
              states: { "0,1": "compare", "1,0": "compare" },
              caption: "row i, column j = 1 means players i and j conflict",
            },
            {
              kind: "vars",
              items: [
                { name: "ages", value: "2 vs 1" },
                { name: "scores", value: "4 vs 5" },
                { name: "conflict", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Team {0,2}: same age → 10",
          body:
            "Players 0 and 2 are both 2 years old - same-age players never conflict, even with scores 4 and 6.\n\nThe team is valid, so `best` becomes `4 + 6 = 10`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "conflicts",
              rows: [
                [0, 1, 0, 1],
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [1, 0, 0, 0],
              ],
              states: { "0,2": "found", "2,0": "found" },
              caption: "no conflict between players 0 and 2",
            },
            { kind: "calc", left: "4", op: "+", right: "6", result: "10" },
            { kind: "vars", items: [{ name: "best", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Team {0,1,2}: rejected",
          body:
            "Adding player 1 to that team brings back the 0-1 conflict, so this mask is thrown away even though its sum `4 + 5 + 6 = 15` is larger.\n\nThe pair check is what keeps the brute force honest.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "conflicts",
              rows: [
                [0, 1, 0, 1],
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [1, 0, 0, 0],
              ],
              states: { "0,1": "out", "1,0": "out" },
              caption: "players 0 and 1 conflict → mask rejected",
            },
            {
              kind: "vars",
              items: [
                { name: "team", value: "{0, 1, 2}" },
                { name: "sum", value: "15" },
                { name: "valid", value: "no", state: "muted" },
                { name: "best", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Team {1,2,3}: valid → 16",
          body:
            "Players 1 and 3 are both 1 year old (no conflict), and player 2 is 2 years old with score 6 - older and higher, so no conflict either.\n\n`5 + 6 + 5 = 16` is the new best.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "conflicts",
              rows: [
                [0, 1, 0, 1],
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [1, 0, 0, 0],
              ],
              states: {
                "1,2": "found",
                "2,1": "found",
                "1,3": "found",
                "3,1": "found",
                "2,3": "found",
                "3,2": "found",
              },
              caption: "all pairs inside {1,2,3} are conflict-free",
            },
            { kind: "calc", left: "5 + 6", op: "+", right: "5", result: "16" },
            { kind: "vars", items: [{ name: "best", value: "16", state: "new" }] },
          ],
        },
        {
          title: "All 16 masks checked → 16",
          body:
            "Every subset has been tested and the best valid total is 16. Correct - but with n up to 1000, 2ⁿ masks is impossibly many, so we need something smarter.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "16", sub: "exhaustive but exponential" }],
        },
      ],
    },
    {
      id: "sort-lis-dp",
      name: "Sort by age + LIS-style DP",
      tagline: "After sorting by age, a valid team is just a subsequence with non-decreasing scores - maximize its sum.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "players = sorted (age, score) pairs",
        "dp = [0] * n, best = 0",
        "for i in 0..n-1:",
        "    dp[i] = score of players[i]",
        "    for j in 0..i-1:",
        "        if score[j] <= score[i]:",
        "            dp[i] = max(dp[i], dp[j] + score[i])",
        "    best = max(best, dp[i])",
        "return best",
      ],
      code: `def best_team_score(scores, ages):
    players = sorted(zip(ages, scores))
    n, best = len(players), 0
    dp = [0] * n
    for i in range(n):
        dp[i] = players[i][1]
        for j in range(i):
            if players[j][1] <= players[i][1]:
                dp[i] = max(dp[i], dp[j] + players[i][1])
        best = max(best, dp[i])
    return best`,
      steps: [
        {
          title: "Sort by age, then score",
          body:
            "Once players are ordered by age, a valid team is exactly a subsequence with **non-decreasing scores**: an older player may never have a smaller score than a younger teammate.\n\nAge first, score second - equal-age players are ordered by score, and equal ages can always be taken together.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why non-decreasing?",
            text: "A conflict is a younger player with a strictly higher score. So along increasing age, scores must never drop. Equal scores are fine, hence <= rather than <.",
          },
          visual: [
            { kind: "array", label: "ages (sorted)", values: [1, 1, 2, 2] },
            { kind: "array", label: "scores (sorted)", values: [5, 5, 4, 6] },
          ],
        },
        {
          title: "i = 0: a team of one",
          body:
            "`dp[i]` = best total score of a valid team whose last member (in sorted order) is player i. Start with the player alone: `dp[0] = 5`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "scores", values: [5, 5, 4, 6], pointers: [{ name: "i", index: 0 }], states: { 0: "active" } },
            { kind: "array", label: "dp", values: [5, 0, 0, 0], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1: j = 0 qualifies (5 ≤ 5)",
          body:
            "Look back at every `j < i`. Player 0 has score 5 ≤ 5, so he can join the team: `dp[1] = max(5, dp[0] + 5) = 10`.\n\nEquality is allowed - equal scores never conflict.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "scores",
              values: [5, 5, 4, 6],
              pointers: [
                { name: "j", index: 0, tone: "mint" },
                { name: "i", index: 1 },
              ],
              states: { 0: "compare", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "5 ≤ 5", tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "+", right: "5", result: "10" },
            { kind: "array", label: "dp", values: [5, 10, 0, 0], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 2: nobody can join score 4",
          body:
            "Player 2 has score 4. Both earlier scores are 5 - larger - so neither can join without a conflict: `dp[2]` stays 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "scores",
              values: [5, 5, 4, 6],
              pointers: [
                { name: "j", index: 0, tone: "muted" },
                { name: "i", index: 2 },
              ],
              states: { 0: "out", 1: "out", 2: "active" },
            },
            { kind: "array", label: "dp", values: [5, 10, 4, 0], states: { 2: "found" } },
          ],
        },
        {
          title: "i = 3: best predecessor dp = 10",
          body:
            "Score 6 is ≥ every earlier score, so all three j's qualify. Take the largest `dp[j]`, which is 10 (the two age-1 players): `dp[3] = 10 + 6 = 16`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "scores",
              values: [5, 5, 4, 6],
              pointers: [{ name: "i", index: 3 }],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
              caption: "all earlier scores are ≤ 6",
            },
            { kind: "calc", left: "10", op: "+", right: "6", result: "16" },
            { kind: "array", label: "dp", values: [5, 10, 4, 16], states: { 3: "found" } },
          ],
        },
        {
          title: "best = max(dp) = 16",
          body:
            "The answer is the largest dp value - the best team may end at any player.\n\nSorting costs O(n log n) and the double loop O(n²), for O(n²) overall and O(n) extra space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "dp", values: [5, 10, 4, 16], states: { 3: "found" } },
            { kind: "answer", label: "return", value: "16", sub: "score 5 + 5 + 6" },
          ],
        },
      ],
    },
    {
      id: "sort-fenwick",
      name: "Sort + Fenwick tree",
      tagline: "Same DP, but a max Fenwick tree answers 'best team with score ≤ this' in O(log n).",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "players = sorted (age, score) pairs",
        "rank = compress scores to 1..m",
        "bit = [0] * (m + 1), answer = 0",
        "for age, score in players:",
        "    r, best = rank[score], 0",
        "    i = r",
        "    while i > 0:                  # prefix max over scores <= score",
        "        best = max(best, bit[i])",
        "        i -= i & -i",
        "    best += score",
        "    i = r",
        "    while i <= m:                # publish to larger scores",
        "        bit[i] = max(bit[i], best)",
        "        i += i & -i",
        "    answer = max(answer, best)",
        "return answer",
      ],
      code: `def best_team_score(scores, ages):
    players = sorted(zip(ages, scores))
    rank = {v: i + 1 for i, v in enumerate(sorted(set(scores)))}
    bit = [0] * (len(rank) + 1)
    answer = 0
    for age, score in players:
        r, best = rank[score], 0
        i = r
        while i:                       # prefix max: scores <= score
            best = max(best, bit[i])
            i -= i & -i
        best += score
        i = r
        while i < len(bit):             # publish to larger scores
            bit[i] = max(bit[i], best)
            i += i & -i
        answer = max(answer, best)
    return answer`,
      steps: [
        {
          title: "Compress scores to ranks",
          body:
            "A Fenwick tree is indexed `1..m`, so map each distinct score to a rank: 4 → 1, 5 → 2, 6 → 3. `bit[i]` stores the best team score for a range of ranks ending at `i`.\n\nAll zeros to start - index 0 is unused.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "4", value: "1", state: "new" },
                { key: "5", value: "2", state: "new" },
                { key: "6", value: "3", state: "new" },
              ],
            },
            { kind: "array", label: "bit", values: [0, 0, 0, 0], indexLabels: [0, 1, 2, 3] },
          ],
        },
        {
          title: "Player (age 1, score 5): query 0",
          body:
            "Query the max over ranks ≤ 2: visit `i = 2` (bit[2] = 0), then `i -= 2` lands on 0 and stops. `best = 0 + 5 = 5`.\n\nThen the update writes 5 at `i = 2` and `i = 4` (out of range), so bit[2] = 5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bit",
              values: [0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "i", index: 2 }],
              states: { 2: "visited" },
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
          ],
        },
        {
          title: "Update bit[2] = 5",
          body:
            "The update climbs `i += i & -i`: from 2 to 4, which is past the end. Only `bit[2]` changes.\n\nEvery later query whose range covers rank 2 will now see this 5.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "bit",
              values: [0, 0, 5, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "5" },
                { name: "i", value: "2 → 4 (stop)" },
              ],
            },
          ],
        },
        {
          title: "Second (1, 5): query reads 5",
          body:
            "The same prefix query now finds `bit[2] = 5`, so `best = 5 + 5 = 10`.\n\nThe team is both age-1 players - equal ages never conflict.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bit",
              values: [0, 0, 5, 0],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "i", index: 2 }],
              states: { 2: "visited" },
            },
            { kind: "calc", left: "5", op: "+", right: "5", result: "10" },
            { kind: "vars", items: [{ name: "bit[2] after update", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Player (2, 4): query rank 1 is empty",
          body:
            "Rank 1: visit `i = 1` (bit[1] = 0), then `i -= 1` stops. `best = 0 + 4 = 4`.\n\nThe update sets bit[1] = 4 and bit[2] = max(10, 4) = 10 - a low score never beats the age-1 pair.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "bit",
              values: [0, 0, 10, 0],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "i", index: 1 }],
              states: { 1: "visited", 2: "muted" },
            },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            { kind: "array", label: "bit after update", values: [0, 4, 10, 0], indexLabels: [0, 1, 2, 3], states: { 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Player (2, 6): query visits 3 then 2",
          body:
            "Rank 3: visit `i = 3` (0), then `i -= 1` gives 2 (10), then stops. `best = 10 + 6 = 16`.\n\nThe update writes 16 at bit[3], and the answer becomes 16.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "bit",
              values: [0, 4, 10, 0],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "i", index: 3 }],
              states: { 3: "visited", 2: "visited" },
              caption: "walk: 3 → 2 → 0",
            },
            { kind: "calc", left: "10", op: "+", right: "6", result: "16" },
            { kind: "array", label: "bit after update", values: [0, 4, 10, 16], indexLabels: [0, 1, 2, 3], states: { 3: "found" } },
          ],
        },
        {
          title: "Answer = 16",
          body:
            "Every player was processed once, and each query and update walked at most O(log n) nodes - O(n log n) overall.\n\nThis is the optimal approach for n up to 1000 (or far beyond).",
          pseudoLine: 16,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "16", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
  ],
};
