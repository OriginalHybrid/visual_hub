import type { Lesson } from "../../lib/types";

export const maximumCompatibilityScoreSum: Lesson = {
  question: 1947,
  statement:
    "There are `n` students and `n` mentors, and each of them answers the same `m` questions with 0 or 1. The compatibility score of a student-mentor pair is the number of questions they answered the same. Assign every student to a distinct mentor to maximize the sum of compatibility scores, and return that maximum.",
  example: {
    input:
      "students = [[1,1,0],[1,0,1],[0,0,1]], mentors = [[1,0,0],[0,0,1],[1,1,0]]",
    output: "8",
    explanation:
      "Student 0 → mentor 2 (3 matches), student 1 → mentor 0 (2 matches), student 2 → mentor 1 (3 matches): 3 + 2 + 3 = 8.",
  },
  tags: ["Array", "Dynamic Programming", "Backtracking", "Bitmask"],
  approaches: [
    {
      id: "all-permutations",
      name: "All permutations",
      tagline: "Hand out the mentors in every possible order and keep the best total.",
      time: "O(n! · n · m)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for perm in all n! orderings of mentors:",
        "    total = 0",
        "    for i in 0..n-1:",
        "        total += matches(students[i], mentors[perm[i]])",
        "    best = max(best, total)",
        "return best",
      ],
      code: `import itertools
def max_compatibility_sum(students, mentors):
    n = len(students)
    best = 0
    for perm in itertools.permutations(range(n)):
        total = 0
        for i in range(n):
            total += sum(a == b for a, b in zip(students[i], mentors[perm[i]]))
        best = max(best, total)
    return best`,
      steps: [
        {
          title: "The search space: 3! = 6 assignments",
          body:
            "An assignment is just a permutation: student `i` gets mentor `perm[i]`. With `n = 3` there are 3! = 6 permutations, so we can literally try every one and keep the largest total.\n\nEach pair is scored by comparing the two answer lists position by position.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "students",
              rows: [
                [1, 1, 0],
                [1, 0, 1],
                [0, 0, 1],
              ],
              caption: "rows: students 0-2 · columns: questions 0-2",
            },
            {
              kind: "matrix",
              label: "mentors",
              rows: [
                [1, 0, 0],
                [0, 0, 1],
                [1, 1, 0],
              ],
              caption: "rows: mentors 0-2",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "permutations", value: "3! = 6" },
              ],
            },
          ],
        },
        {
          title: "Score the first pair: student 0 vs mentor 0",
          body:
            "The first permutation is the identity `[0, 1, 2]`. Its first pair is student 0 `[1,1,0]` against mentor 0 `[1,0,0]`.\n\nCompare question by question: 1 = 1 ✓, 1 ≠ 0, 0 = 0 ✓ - so this pair scores **2**.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "student 0",
              values: [1, 1, 0],
              states: { 0: "found", 1: "out", 2: "found" },
              indexLabels: ["q0", "q1", "q2"],
            },
            {
              kind: "array",
              label: "mentor 0",
              values: [1, 0, 0],
              states: { 0: "found", 1: "out", 2: "found" },
              indexLabels: ["q0", "q1", "q2"],
            },
            {
              kind: "vars",
              items: [{ name: "matches", value: "2" }],
            },
          ],
        },
        {
          title: "Finish permutation [0,1,2]: total 4",
          body:
            "Continue down the identity permutation: student 1 vs mentor 1 scores 2, student 2 vs mentor 2 scores 0.\n\nWriting all pair scores as a matrix (rows = students, columns = mentors) makes this easy to follow - the diagonal is exactly `perm = [0, 1, 2]`, and `total = 2 + 2 + 0 = 4`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "pair scores",
              rows: [
                [2, 0, 3],
                [2, 2, 1],
                [1, 3, 0],
              ],
              states: { "0,0": "active", "1,1": "active", "2,2": "active" },
              caption: "diagonal cells: the pairs used by perm [0, 1, 2]",
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "2 + 2 + 0 = 4" }],
            },
          ],
        },
        {
          title: "4 beats the current best 0",
          body:
            "The permutation is complete, so compare its total with `best`: `4 > 0`. The identity permutation becomes the score to beat.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "0",
              result: "True",
              verdictText: "new best = 4",
            },
            {
              kind: "vars",
              items: [{ name: "best", value: "4", state: "new" }],
            },
          ],
        },
        {
          title: "A stronger permutation: [2, 0, 1]",
          body:
            "Later the permutation `[2, 0, 1]` arrives: student 0 → mentor 2 (3), student 1 → mentor 0 (2), student 2 → mentor 1 (3).\n\nThese are the anti-diagonal cells, and they sum to `3 + 2 + 3 = 8`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "pair scores",
              rows: [
                [2, 0, 3],
                [2, 2, 1],
                [1, 3, 0],
              ],
              states: { "0,2": "active", "1,0": "active", "2,1": "active" },
              caption: "cells used by perm [2, 0, 1]",
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "3 + 2 + 3 = 8" }],
            },
          ],
        },
        {
          title: "8 beats 4 → best = 8",
          body:
            "`8 > 4`, so `best` is replaced. No later permutation can do better than this one - but the brute force does not know that and keeps checking.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "4",
              result: "True",
              verdictText: "new best = 8",
            },
            {
              kind: "vars",
              items: [{ name: "best", value: "8", state: "found" }],
            },
          ],
        },
        {
          title: "All 6 permutations checked → return 8",
          body:
            "The remaining permutations total 6, 2, 2 and 6 - none of them beats 8. The loop ends and `best = 8` is returned.\n\nCorrect, but the work grows like `n!`: for `n = 8` that is 40,320 permutations, each scored cell by cell.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "The constraints allow n up to 8, so 8! = 40,320 permutations is already millions of comparisons. The next approaches remember work instead of repeating it.",
          },
          visual: [
            {
              kind: "array",
              label: "total per permutation",
              values: [4, 6, 2, 2, 8, 6],
              indexLabels: ["[0,1,2]", "[0,2,1]", "[1,0,2]", "[1,2,0]", "[2,0,1]", "[2,1,0]"],
              states: { 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "8",
              sub: "the best of 6 permutations",
            },
          ],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP",
      tagline: "The used mentors are a bitmask; dp[mask] is the best total after assigning the first popcount(mask) students.",
      time: "O(2^n · n)",
      space: "O(2^n)",
      pseudocode: [
        "score[i][j] = matches(students[i], mentors[j])",
        "dp = [0] * 2^n",
        "for mask in 0 .. 2^n - 1:",
        "    i = number of set bits in mask",
        "    if i == n: continue",
        "    for j in 0 .. n-1:",
        "        if mentor j is not in mask:",
        "            dp[mask | 1<<j] = max(dp[mask | 1<<j], dp[mask] + score[i][j])",
        "return dp[2^n - 1]",
      ],
      code: `def max_compatibility_sum(students, mentors):
    n = len(students)
    score = [[sum(a == b for a, b in zip(s, m)) for m in mentors] for s in students]
    dp = [0] * (1 << n)
    for mask in range(1 << n):
        i = bin(mask).count("1")
        if i == n:
            continue
        for j in range(n):
            if not mask & (1 << j):
                dp[mask | (1 << j)] = max(dp[mask | (1 << j)], dp[mask] + score[i][j])
    return dp[(1 << n) - 1]`,
      steps: [
        {
          title: "Precompute every pair score",
          body:
            "Every assignment uses one score per (student, mentor) pair, so compute them once: `score[i][j] = matches(students[i], mentors[j])`.\n\nRows are students, columns are mentors - the same table the permutation approach summed along its diagonals.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "score",
              rows: [
                [2, 0, 3],
                [2, 2, 1],
                [1, 3, 0],
              ],
              caption: "score[i][j] = questions student i and mentor j answered the same",
            },
          ],
        },
        {
          title: "dp over mentor masks",
          body:
            "Instead of remembering a whole permutation, remember only **which mentors are taken** - a bitmask. `dp[mask]` is the best total after the first `popcount(mask)` students have been assigned.\n\nWith 3 mentors there are 2³ = 8 masks, all starting at 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0, 0, 0, 0, 0],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
            },
            {
              kind: "vars",
              items: [{ name: "masks", value: "2³ = 8" }],
            },
          ],
        },
        {
          title: "mask = 000 → student 0 is next",
          body:
            "Masks are visited in increasing order, starting at `000`. The number of set bits is 0, so no mentor is taken yet and student 0 is the one to place.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0, 0, 0, 0, 0],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "000" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Relax all three mentors from 000",
          body:
            "For every mentor not in the mask, try `dp[mask] + score[i][j]` and keep it if it improves the target mask: `dp[001] = 0 + 2 = 2`, `dp[010] = 0 + 0 = 0`, `dp[100] = 0 + 3 = 3`.\n\nSo after mask 000: taking mentor 2 for student 0 is worth 3, mentor 0 is worth 2, mentor 1 is worth nothing.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "dp[001] = max(0, 0 + score[0][0])",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
            },
            {
              kind: "calc",
              label: "dp[100] = max(0, 0 + score[0][2])",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 0, 0, 3, 0, 0, 0],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 1: "active", 4: "active" },
            },
            {
              kind: "vars",
              items: [{ name: "dp[010]", value: "0 + 0 = 0" }],
            },
          ],
        },
        {
          title: "mask = 001 → i = 1",
          body:
            "Mask `001` means mentor 0 is taken, and one bit is set, so student 1 is next. Only mentors 1 and 2 are free: `dp[011] = max(0, 2 + 2) = 4` and `dp[101] = max(0, 2 + 1) = 3`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "dp[011] = max(0, dp[001] + score[1][1])",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
            },
            {
              kind: "calc",
              label: "dp[101] = max(0, dp[001] + score[1][2])",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 0, 4, 3, 3, 0, 0],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 3: "active", 5: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "001" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "mask = 010: one path improves, one does not",
          body:
            "From `010` (mentor 1 taken) student 1 can take mentor 0 or mentor 2: `dp[011] = max(4, 0 + 2) = 4` - no improvement - and `dp[110] = max(0, 0 + 1) = 1`.\n\nThe same relaxation, just less promising numbers.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "dp[011] = max(4, 0 + score[1][0])",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdictText: "max(4, 2) = 4 → unchanged",
            },
            {
              kind: "calc",
              label: "dp[110] = max(0, 0 + score[1][2])",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 0, 4, 3, 3, 1, 0],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 6: "active" },
            },
          ],
        },
        {
          title: "mask = 011 → student 2 completes a path",
          body:
            "Mask `011` already used two mentors, so only mentor 2 is left for student 2: `dp[111] = max(0, 4 + 0) = 4`.\n\nThat is a complete assignment worth 4 - but better ones are still coming.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "dp[111] = max(0, dp[011] + score[2][2])",
              left: "4",
              op: "+",
              right: "0",
              result: "4",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 0, 4, 3, 3, 1, 4],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 7: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "011" },
                { name: "i", value: "2" },
              ],
            },
          ],
        },
        {
          title: "mask = 100: assign mentor 2 first, then mentor 0",
          body:
            "The mask that started with mentor 2 is the strongest: `dp[101] = max(3, 3 + 2) = 5` and `dp[110] = max(1, 3 + 2) = 5`.\n\nNotice `dp[101]` was 3 and is now 5 - the DP keeps the best of both ways to reach the same mask.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "dp[101] = max(3, dp[100] + score[1][0])",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
            },
            {
              kind: "calc",
              label: "dp[110] = max(1, dp[100] + score[1][1])",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 0, 4, 3, 5, 5, 4],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 5: "active", 6: "active" },
            },
          ],
        },
        {
          title: "mask = 101 → dp[111] = 8",
          body:
            "Mask `101` has mentors 0 and 2 taken, so student 2 gets mentor 1: `dp[111] = max(4, 5 + 3) = 8`.\n\nThis is the assignment `[2, 0, 1]` from the permutation approach - the DP found it without enumerating permutations.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "dp[111] = max(4, dp[101] + score[2][1])",
              left: "5",
              op: "+",
              right: "3",
              result: "8",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 0, 4, 3, 5, 5, 8],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 7: "found" },
            },
          ],
        },
        {
          title: "mask = 110 does not improve → return 8",
          body:
            "The last useful mask is `110`: `dp[111] = max(8, 5 + 1) = 8`, unchanged. Every mask has been processed and `dp[111]` - all mentors used - holds the optimum.\n\nReturn `dp[2³ − 1] = 8`.",
          pseudoLine: 9,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the DP is correct",
            text: "Any assignment can be built student by student, and dp[mask] only depends on the set of used mentors, not on their order. That is exactly what makes the mask a sufficient state.",
          },
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 0, 4, 3, 5, 5, 8],
              indexLabels: ["000", "001", "010", "011", "100", "101", "110", "111"],
              states: { 7: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "8",
              sub: "dp[111] · O(2³ · 3) work instead of 3! permutations",
            },
          ],
        },
      ],
    },
    {
      id: "hungarian",
      name: "Hungarian matching",
      tagline: "Treat it as a weighted bipartite matching and solve the assignment problem in O(n³).",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "cost[i][j] = -score[i][j]          # maximize score = minimize cost",
        "u, v, p, way = zeros              # potentials, matching, back-pointers",
        "for i in 1..n:                   # insert student i",
        "    j0 = 0                       # virtual column",
        "    while mentor p[j0] is matched:",
        "        delta = min over free j of cost - u - v",
        "        update u, v by delta",
        "        j0 = the column that achieved delta",
        "    flip the path along way: p[j0] = p[j1]",
        "return -v[0]                     # min cost, negated back to a score",
      ],
      code: `def max_compatibility_sum(students, mentors):
    score = [[sum(a == b for a, b in zip(s, m)) for m in mentors] for s in students]
    return -min_cost([[-x for x in row] for row in score])

def min_cost(cost):                          # Hungarian assignment, O(n^3)
    n = len(cost)
    u, v, p, way = [0]*(n+1), [0]*(n+1), [0]*(n+1), [0]*(n+1)
    for i in range(1, n+1):                   # insert student i
        p[0], j0 = i, 0
        minv, used = [float("inf")]*(n+1), [False]*(n+1)
        while p[j0]:                         # grow the alternating tree
            used[j0] = True
            i0, delta, j1 = p[j0], float("inf"), 0
            for j in range(1, n+1):
                if not used[j]:
                    cur = cost[i0-1][j-1] - u[i0] - v[j]
                    if cur < minv[j]: minv[j], way[j] = cur, j0
                    if minv[j] < delta: delta, j1 = minv[j], j
            for j in range(n+1):
                if used[j]: u[p[j]] += delta; v[j] -= delta
                else: minv[j] -= delta
            j0 = j1
        while j0:                            # flip the augmenting path
            j1 = way[j0]; p[j0] = p[j1]; j0 = j1
    return -v[0]`,
      steps: [
        {
          title: "Maximize the score = minimize the cost",
          body:
            "A valid assignment is a **perfect matching** between students and mentors. Matching algorithms are usually written for minimum cost, so negate the scores: maximizing `3 + 2 + 3` is the same as minimizing `(−3) + (−2) + (−3)`.\n\nThe Hungarian algorithm maintains a matching plus potentials `u` and `v`, and improves the matching one student at a time.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "cost = −score",
              rows: [
                [-2, 0, -3],
                [-2, -2, -1],
                [-1, -3, 0],
              ],
              caption: "rows: students · columns: mentors · the best pair for student 0 is mentor 2 (cost −3)",
            },
            {
              kind: "vars",
              items: [{ name: "goal", value: "minimize total cost" }],
            },
          ],
        },
        {
          title: "Start from nothing",
          body:
            "Initially no mentor is matched (`p` is all zeros) and both potential vectors are zero. The slack of an edge is `cost − u − v` - how much cheaper it is than the potentials currently allow.\n\nWith everything at zero, slack is just the cost itself.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "matching p (mentor → student)",
              entries: [],
              emptyHint: "no mentor matched yet",
            },
            {
              kind: "vars",
              items: [
                { name: "u", value: "[0, 0, 0]" },
                { name: "v", value: "[0, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "Student 0: cheapest slack is −3",
          body:
            "Insert student 0. The slack row is `cost[0] − u[0] − v` = `[-2, 0, -3]`. The smallest value wins: `delta = −3` at mentor 2.\n\nThat single number says mentor 2 is the most undervalued column for this student.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "slack for student 0",
              values: [-2, 0, -3],
              indexLabels: ["m0", "m1", "m2"],
              states: { 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "delta", value: "−3" },
                { name: "j1", value: "mentor 2" },
              ],
            },
          ],
        },
        {
          title: "Update potentials, match mentor 2 ↔ student 0",
          body:
            "Potentials absorb the slack: `u[0] += −3 → −3` and `v[0] −= −3 → 3`. Then the augmenting path is flipped, so mentor 2 is matched to student 0.\n\n`v[0]` is special - it accumulates the total price, so at the end `−v[0]` is the minimum cost.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              label: "u[0] += delta",
              left: "0",
              op: "+",
              right: "−3",
              result: "−3",
            },
            {
              kind: "calc",
              label: "v[0] −= delta",
              left: "0",
              op: "−",
              right: "−3",
              result: "3",
            },
            {
              kind: "hash",
              label: "matching p (mentor → student)",
              entries: [{ key: "mentor 2", value: "student 0", state: "new" }],
            },
          ],
        },
        {
          title: "Student 1: cheapest slack is −2",
          body:
            "Now insert student 1. Its slack row is `cost[1] − u[1] − v` = `[-2, -2, -1]`. Mentors 0 and 1 tie at −2, and the scan keeps the first one: `delta = −2` at mentor 0.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "slack for student 1",
              values: [-2, -2, -1],
              indexLabels: ["m0", "m1", "m2"],
              states: { 0: "found", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "delta", value: "−2" },
                { name: "j1", value: "mentor 0" },
              ],
            },
          ],
        },
        {
          title: "Match mentor 0 ↔ student 1",
          body:
            "`u[1] += −2 → −2` and `v[0] −= −2 → 5`. Mentor 0 is free, so the path is just one edge and student 1 takes it.\n\nThe matching now covers students 0 and 1 with mentors 2 and 0.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              label: "u[1] += delta",
              left: "0",
              op: "+",
              right: "−2",
              result: "−2",
            },
            {
              kind: "calc",
              label: "v[0] −= delta",
              left: "3",
              op: "−",
              right: "−2",
              result: "5",
            },
            {
              kind: "hash",
              label: "matching p (mentor → student)",
              entries: [
                { key: "mentor 2", value: "student 0" },
                { key: "mentor 0", value: "student 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Student 2: cheapest slack is −3",
          body:
            "The last student scans `cost[2] − u[2] − v` = `[-1, -3, 0]`. The minimum is −3 at mentor 1, so `delta = −3`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "slack for student 2",
              values: [-1, -3, 0],
              indexLabels: ["m0", "m1", "m2"],
              states: { 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "delta", value: "−3" },
                { name: "j1", value: "mentor 1" },
              ],
            },
          ],
        },
        {
          title: "Match mentor 1 ↔ student 2",
          body:
            "`u[2] += −3 → −3` and `v[0] −= −3 → 8`. Mentor 1 is the last free mentor, so the matching is complete: student 0 → mentor 2, student 1 → mentor 0, student 2 → mentor 1.\n\nIn this example every augmenting path was a single edge. With conflicts, the `way` chain would reassign earlier mentors instead of starting over.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              label: "u[2] += delta",
              left: "0",
              op: "+",
              right: "−3",
              result: "−3",
            },
            {
              kind: "calc",
              label: "v[0] −= delta",
              left: "5",
              op: "−",
              right: "−3",
              result: "8",
            },
            {
              kind: "hash",
              label: "matching p (mentor → student)",
              entries: [
                { key: "mentor 2", value: "student 0" },
                { key: "mentor 0", value: "student 1" },
                { key: "mentor 1", value: "student 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "−v[0] = −8 → return 8",
          body:
            "The matching is perfect, so `min_cost` returns `−v[0] = −8` - the minimum of the negated scores. The outer function negates it back: `−(−8) = 8`.\n\nSame answer as the DP, but the matching approach does not depend on `2^n`: it runs in polynomial time `O(n³)`.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [
            {
              kind: "hash",
              label: "final matching",
              entries: [
                { key: "mentor 2", value: "student 0 · score 3", state: "found" },
                { key: "mentor 0", value: "student 1 · score 2", state: "found" },
                { key: "mentor 1", value: "student 2 · score 3", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "8",
              sub: "−v[0] = −8, negated back to 8",
            },
          ],
        },
      ],
    },
  ],
};
