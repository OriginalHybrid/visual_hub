import type { Lesson } from "../../lib/types";

export const bestSightseeingPair: Lesson = {
  question: 1014,
  statement:
    "You are given an integer array `values` where `values[i]` is the value of the i-th sightseeing spot. Two spots `i < j` have distance `j - i`, and the score of the pair is `values[i] + values[j] + i - j`. Return the maximum score over every pair of spots.",
  example: {
    input: "values = [8, 1, 5, 2, 6]",
    output: "11",
    explanation: "The best pair is i = 0, j = 2: 8 + 5 + 0 - 2 = 11.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Try every pair i < j and keep the best score.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        score = values[i] + values[j] + i - j",
        "        best = max(best, score)",
        "return best",
      ],
      code: `def max_score_sightseeing_pair(values):
    best = 0
    n = len(values)
    for i in range(n):
        for j in range(i + 1, n):
            score = values[i] + values[j] + i - j
            best = max(best, score)
    return best`,
      steps: [
        {
          title: "Pin i = 0, j starts at 1",
          body:
            "A valid pair needs `i < j`, so for each `i` we only scan the spots to its right. Nothing is scored yet - first set up the two indexes.\n\nWith `n = 5` there are 5·4/2 = 10 pairs to check.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "n", value: "5" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First pair: 8 + 1 + 0 − 1",
          body:
            "Score pair (0, 1) with the formula exactly as written: add both values, add `i`, subtract `j`.\n\n`8 + 1 + 0 - 1 = 8`, so `best` becomes 8.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "8 + 1", tone: "amber" }],
            },
            { kind: "calc", left: "8 + 1 + 0", op: "−", right: "1", result: "8" },
            { kind: "vars", items: [{ name: "best", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Pair (0, 2) scores 11",
          body:
            "Move `j` one step right: `8 + 5 + 0 - 2 = 11`.\n\n11 beats the current best 8, so `best` is replaced. This pair will turn out to be the winner.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "8 + 5", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "8 + 5 + 0",
              op: "−",
              right: "2",
              result: "11",
              verdict: "match",
              verdictText: "11 > 8 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "11", state: "found" }] },
          ],
        },
        {
          title: "i moves to 1: 1 + 5 + 1 − 2",
          body:
            "After `j` has visited everything right of 0, `i` advances and `j` restarts right after it. Pair (1, 2) gives `1 + 5 + 1 - 2 = 5`.\n\n5 is below 11, so `best` does not change.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "1 + 5", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1 + 5 + 1",
              op: "−",
              right: "2",
              result: "5",
              verdict: "too-small",
              verdictText: "5 < 11 → keep 11",
            },
            { kind: "vars", items: [{ name: "best", value: "11" }] },
          ],
        },
        {
          title: "Last pair: 2 + 6 + 3 − 4",
          body:
            "Fast-forward to the final pair (3, 4) - every pair in between scored below 11. `2 + 6 + 3 - 4 = 7`.\n\n7 < 11, so the answer is settled. The double loop is finished.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 4, label: "2 + 6", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2 + 6 + 3",
              op: "−",
              right: "4",
              result: "7",
              verdict: "too-small",
              verdictText: "7 < 11 → keep 11",
            },
            { kind: "vars", items: [{ name: "best", value: "11" }] },
          ],
        },
        {
          title: "Return best = 11",
          body:
            "All 10 pairs were scored and the maximum was 11, from spots 0 and 2.\n\nBrute force is correct but touches every pair - O(n²) additions for n spots.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "For n = 100,000 spots that is about 5 billion pairs. The next approaches cut this down to a single pass.",
          },
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "out" },
              connectors: [{ from: 0, to: 2, label: "11", tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "11", sub: "pair (0, 2)" },
          ],
        },
      ],
    },
    {
      id: "prefix-best",
      name: "Prefix best array",
      tagline: "Split the score into a left half and a right half, then precompute the best left half for every j.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "left = [values[0]] * n      # left[i] = max(values[t] + t) for t <= i",
        "for i in 1..n-1:",
        "    left[i] = max(left[i-1], values[i] + i)",
        "best = 0",
        "for j in 1..n-1:",
        "    best = max(best, left[j-1] + values[j] - j)",
        "return best",
      ],
      code: `def max_score_sightseeing_pair(values):
    n = len(values)
    left = [values[0]] * n
    for i in range(1, n):
        left[i] = max(left[i - 1], values[i] + i)
    best = 0
    for j in range(1, n):
        best = max(best, left[j - 1] + values[j] - j)
    return best`,
      steps: [
        {
          title: "Split the score in two halves",
          body:
            "Rearrange the formula: `values[i] + values[j] + i - j = (values[i] + i) + (values[j] - j)`. The first half depends only on `i`, the second only on `j`.\n\nFor pair (0, 2): `(8 + 0) + (5 - 2) = 8 + 3 = 11`. So for every `j` we only need the best left half before it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "11", tone: "amber" }],
            },
            { kind: "calc", label: "the two halves", left: "8 + 0", op: "+", right: "5 − 2", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "left half", value: "8" },
                { name: "right half", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Seed left[0] = 8 + 0 = 8",
          body:
            "`left[i]` stores the largest `values[t] + t` for every `t <= i`. At index 0 there is only one choice: `left[0] = 8 + 0 = 8`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "left", values: [8], states: { 0: "active" } },
            { kind: "calc", left: "8", op: "+", right: "0", result: "8" },
          ],
        },
        {
          title: "i = 1: candidate 1 + 1 = 2",
          body:
            "Extend the prefix. The candidate for index 1 is `values[1] + 1 = 2`.\n\nCompare with the running best 8: 2 is smaller, so `left[1]` stays 8.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "left", values: [8, 8], states: { 1: "compare" } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "too-small", verdictText: "2 < 8 → keep 8" },
          ],
        },
        {
          title: "i = 2: candidate 5 + 2 = 7",
          body:
            "Next index: `5 + 2 = 7`, still below 8.\n\nSo `left[2] = 8` - the early spot 0 remains the best left half for every `j` so far.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "array", label: "left", values: [8, 8, 8], states: { 2: "compare" } },
            { kind: "calc", left: "5", op: "+", right: "2", result: "7", verdict: "too-small", verdictText: "7 < 8 → keep 8" },
          ],
        },
        {
          title: "i = 4: candidate 6 + 4 = 10",
          body:
            "Skip ahead: `i = 3` gives `2 + 3 = 5`, no threat. At `i = 4` the candidate is `6 + 4 = 10`, which finally beats 8, so `left[4] = 10`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "array", label: "left", values: [8, 8, 8, 8, 10], states: { 4: "found" } },
            { kind: "calc", left: "6", op: "+", right: "4", result: "10", verdict: "match", verdictText: "10 > 8 → replace" },
          ],
        },
        {
          title: "j = 2: 8 + (5 − 2) = 11",
          body:
            "Now scan the right half. For `j = 2`, `values[2] - 2 = 3`, and the best partner strictly to the left is `left[1] = 8`.\n\n`8 + 3 = 11` - a new best.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "array", label: "left", values: [8, 8, 8, 8, 10], states: { 1: "found" }, pointers: [{ name: "left[j-1]", index: 1, tone: "mint" }] },
            { kind: "calc", label: "values[j] − j", left: "5", op: "−", right: "2", result: "3" },
            { kind: "calc", label: "left[j−1] + that", left: "8", op: "+", right: "3", result: "11", verdict: "match", verdictText: "new best" },
          ],
        },
        {
          title: "j = 4: 8 + (6 − 4) = 10",
          body:
            "Last index: `values[4] - 4 = 2` and `left[3] = 8`, so `8 + 2 = 10`. Below 11, so `best` stays 11.\n\nOne pass builds `left`, one pass combines - O(n) time, but the array costs O(n) space.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Can we drop the array?",
            text: "left[j-1] is only ever the best so far. A single running variable can replace the whole array - that is the next approach.",
          },
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active", 4: "compare" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "array", label: "left", values: [8, 8, 8, 8, 10], states: { 3: "found" }, pointers: [{ name: "left[j-1]", index: 3, tone: "mint" }] },
            { kind: "calc", label: "values[j] − j", left: "6", op: "−", right: "4", result: "2" },
            { kind: "calc", label: "left[j−1] + that", left: "8", op: "+", right: "2", result: "10", verdict: "too-small", verdictText: "10 < 11 → keep 11" },
          ],
        },
        {
          title: "Return best = 11",
          body:
            "The prefix array did its job: for every `j` we combined the best earlier left half with the current right half, and 11 was the maximum.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "out" },
              connectors: [{ from: 0, to: 2, label: "8 + 3", tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "11", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "running-best",
      name: "Running best of value + index",
      tagline: "Keep only the best (value + index) seen so far - the score becomes one addition.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "best_left = values[0]        # max(values[i] + i) seen so far",
        "for j in 1..n-1:",
        "    score = best_left + values[j] - j",
        "    best = max(best, score)",
        "    best_left = max(best_left, values[j] + j)",
        "return best",
      ],
      code: `def max_score_sightseeing_pair(values):
    best = 0
    best_left = values[0]
    for j in range(1, len(values)):
        score = best_left + values[j] - j
        best = max(best, score)
        best_left = max(best_left, values[j] + j)
    return best`,
      steps: [
        {
          title: "Keep only the running best",
          body:
            "The `left` array is only ever read as `left[j-1]`, the best left half *so far*. So replace it with one variable: `best_left = max(values[i] + i)` over everything left of `j`.\n\nStart: `best_left = 8` (spot 0), `best = 0`, `j = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active" },
              pointers: [
                { name: "best i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best_left", value: "8" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 1: 8 + (1 − 1) = 8",
          body:
            "Compute the right half first: `values[1] - 1 = 0`. Then the score is `best_left + 0 = 8`.\n\n8 beats the current best 0, so `best = 8`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "best i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "8 + 0", tone: "amber" }],
            },
            { kind: "calc", label: "values[j] − j", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "score", left: "8", op: "+", right: "0", result: "8", verdict: "match", verdictText: "8 > 0 → best = 8" },
          ],
        },
        {
          title: "Spot 1 joins the left pool: 1 + 1 = 2",
          body:
            "After scoring, index 1 can serve later pairs: candidate `values[1] + 1 = 2`.\n\n2 < 8, so `best_left` stays 8 - spot 0 is still the best left half.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active", 1: "visited" },
              pointers: [
                { name: "best i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "too-small", verdictText: "2 < 8 → keep 8" },
            { kind: "vars", items: [{ name: "best_left", value: "8" }] },
          ],
        },
        {
          title: "j = 2: 8 + (5 − 2) = 11",
          body:
            "`values[2] - 2 = 3`, and `best_left` is still 8, so `score = 8 + 3 = 11`.\n\n11 > 8 - a new best.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [
                { name: "best i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "8 + 3", tone: "amber" }],
            },
            { kind: "calc", label: "values[j] − j", left: "5", op: "−", right: "2", result: "3" },
            { kind: "calc", label: "score", left: "8", op: "+", right: "3", result: "11", verdict: "match", verdictText: "11 > 8 → best = 11" },
            { kind: "vars", items: [{ name: "best", value: "11", state: "found" }] },
          ],
        },
        {
          title: "Spot 2 as a left half: 5 + 2 = 7",
          body:
            "Update check: the candidate from index 2 is `5 + 2 = 7`.\n\nStill below 8, so `best_left` does not move.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [
                { name: "best i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: "+", right: "2", result: "7", verdict: "too-small", verdictText: "7 < 8 → keep 8" },
            { kind: "vars", items: [{ name: "best_left", value: "8" }] },
          ],
        },
        {
          title: "j = 3: 8 + (2 − 3) = 7",
          body:
            "`values[3] - 3 = -1`, so `score = 8 + (-1) = 7`.\n\nBelow 11 - `best` stays. (Spot 3 as a left half gives `2 + 3 = 5`, also below 8.)",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "best i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "8 − 1", tone: "amber" }],
            },
            { kind: "calc", label: "values[j] − j", left: "2", op: "−", right: "3", result: "−1" },
            { kind: "calc", label: "score", left: "8", op: "+", right: "−1", result: "7", verdict: "too-small", verdictText: "7 < 11 → keep 11" },
          ],
        },
        {
          title: "j = 4: 8 + (6 − 4) = 10",
          body:
            "Last spot: `values[4] - 4 = 2`, score `8 + 2 = 10`.\n\n10 < 11, so the answer stays 11.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [
                { name: "best i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 4, label: "8 + 2", tone: "amber" }],
            },
            { kind: "calc", label: "values[j] − j", left: "6", op: "−", right: "4", result: "2" },
            { kind: "calc", label: "score", left: "8", op: "+", right: "2", result: "10", verdict: "too-small", verdictText: "10 < 11 → keep 11" },
          ],
        },
        {
          title: "Spot 4 becomes the new left best",
          body:
            "Now index 4 joins the pool: `6 + 4 = 10 > 8`, so `best_left = 10`.\n\nToo late to help - no `j` comes after 4 - but this shows why the update happens *after* scoring: `i` must be strictly left of `j`.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Order matters",
            text: "If we updated best_left first, j = 4 could pair with itself: 6 + 6 + 4 - 4 = 12, which is not a valid pair.",
          },
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "visited", 4: "active" },
              pointers: [{ name: "best i", index: 4 }],
            },
            { kind: "calc", left: "6", op: "+", right: "4", result: "10", verdict: "match", verdictText: "10 > 8 → best_left = 10" },
            { kind: "vars", items: [{ name: "best_left", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Return best = 11",
          body:
            "Every spot was used as `j` once, and `best_left` always held the best earlier spot. One pass, one variable.\n\nO(n) time and O(1) space - the optimal approach.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [8, 1, 5, 2, 6],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "out" },
              connectors: [{ from: 0, to: 2, label: "8 + 3", tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "11", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
