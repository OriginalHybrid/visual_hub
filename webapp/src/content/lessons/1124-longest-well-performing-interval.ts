import type { Lesson } from "../../lib/types";

export const longestWellPerformingInterval: Lesson = {
  question: 1124,
  statement:
    "A day is tiring when `hours[i] > 8`. An interval of days is well-performing when it contains strictly more tiring days than non-tiring days. Given `hours`, return the length of the longest well-performing interval.",
  example: {
    input: "hours = [9, 9, 6, 0, 6, 6, 9]",
    output: "3",
    explanation: "Days 0..2 score +1 +1 -1 = +1: two tiring days beat one non-tiring day. No longer interval stays positive.",
  },
  tags: ["Array", "Hash Table", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every interval and keep the longest one with a positive score.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    score = 0",
        "    for j in i..n-1:",
        "        score += +1 if hours[j] > 8 else -1",
        "        if score > 0: best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def longest_wpi(hours):
    best = 0
    for i in range(len(hours)):
        score = 0
        for j in range(i, len(hours)):
            score += 1 if hours[j] > 8 else -1
            if score > 0:
                best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "Fix a start i, extend j",
          body:
            "Translate the rule first: a tiring day (more than 8 hours) is worth +1, any other day is worth -1. An interval is well-performing exactly when its total score is above 0.\n\nThe naive plan: for every start `i`, extend `j` to the right while tracking the score of `hours[i..j]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "score", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "9 > 8 → score 1 → best 1",
          body:
            "Day 0 is 9 hours, so it is tiring: `score = 0 + 1 = 1`. The score is positive, so `[0..0]` works: `best = max(0, 1) = 1`.\n\nKeep extending - a longer interval may still be positive.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "1 > 0 → best = 1" },
            {
              kind: "vars",
              items: [
                { name: "score", value: "1", state: "active" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Another 9 → score 2 → best 2",
          body:
            "`score = 1 + 1 = 2`, still positive: `best = max(1, 2) = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 > 0 → best = 2" },
            {
              kind: "vars",
              items: [
                { name: "score", value: "2", state: "active" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "6 → score 1 → best 3",
          body:
            "Day 2 has 6 hours - not tiring, so -1: `score = 2 - 1 = 1`. Still positive, and the interval is longer: `best = 3`.\n\nTwo tiring days outnumber one non-tiring day, exactly the definition.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "2", op: "-", right: "1", result: "1", verdict: "match", verdictText: "1 > 0 → best = 3" },
            {
              kind: "vars",
              items: [
                { name: "score", value: "1", state: "active" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Keep extending: score drops to -1",
          body:
            "The next days are 0, 6, 6 - all non-tiring: the score slides to 0, then -1, then -2. The last day (9) lifts it back to -1, but never above 0 again.\n\nNo update from `j = 3` on. Brute force keeps adding days even after the interval stopped working - that is its waste.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 6, tone: "mint" },
              ],
              window: { from: 0, to: 6 },
            },
            { kind: "calc", left: "-2", op: "+", right: "1", result: "-1", verdict: "too-small", verdictText: "not > 0 → no update" },
            {
              kind: "vars",
              items: [
                { name: "score", value: "-1", state: "muted" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Later starts cannot beat 3",
          body:
            "Now `i` moves on. From `i = 4` the window `[6, 6, 9]` scores -1, -2, -1; from `i = 6` the single 9 scores 1, length 1. No start reaches a positive score with length 4, so `best` stays 3.\n\nEvery interval was checked - the whole point, and the cost, of brute force.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 4: "visited", 5: "visited", 6: "active", 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 4, to: 6 },
            },
            {
              kind: "vars",
              items: [
                { name: "i = 4", value: "scores -1, -2, -1" },
                { name: "i = 6", value: "score 1 · length 1" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The best interval found is `[9, 9, 6]`: two tiring days, one non-tiring day.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out", 5: "out", 6: "out" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: "[9, 9, 6] · +1 +1 -1 = +1" },
          ],
        },
      ],
    },
    {
      id: "prefix-scan",
      name: "Prefix sums, scan starts",
      tagline: "Build the balance array once, then for each end find the earliest start with a smaller balance.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "prefix[0] = 0",
        "for i in 0..n-1:",
        "    prefix[i+1] = prefix[i] + (+1 if hours[i] > 8 else -1)",
        "best = 0",
        "for j in 1..n:",
        "    for i in 0..j-1:",
        "        if prefix[i] < prefix[j]:",
        "            best = max(best, j - i); break",
        "return best",
      ],
      code: `def longest_wpi(hours):
    n = len(hours)
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + (1 if hours[i] > 8 else -1)
    best = 0
    for j in range(1, n + 1):
        for i in range(j):
            if prefix[i] < prefix[j]:
                best = max(best, j - i)
                break
    return best`,
      steps: [
        {
          title: "Build the balance array",
          body:
            "Write `P[k]` for the score of the first `k` days. Then days `i..j-1` score exactly `P[j] - P[i]`, and the interval is well-performing when `P[j] > P[i]`.\n\nBuild the array once: `P[0] = 0`, then add +1 for a tiring day and -1 otherwise. First day: `P[1] = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "prefix P",
              values: [0, 1],
              indexLabels: [0, 1],
              states: { 1: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "The full balance array",
          body:
            "Continuing: 1+1=2, 2-1=1, 1-1=0, 0-1=-1, -1-1=-2, -2+1=-1.\n\n`P = [0, 1, 2, 1, 0, -1, -2, -1]`. Read it as a chart: an interval is good exactly when it ends higher than it starts.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              caption: "+1 +1 -1 -1 -1 -1 +1",
            },
            {
              kind: "array",
              label: "prefix P (P[k] = score of the first k days)",
              values: [0, 1, 2, 1, 0, -1, -2, -1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "calc", left: "-2", op: "+", right: "1", result: "-1" },
          ],
        },
        {
          title: "j = 3: P[3] = 1 > P[0] = 0 → length 3",
          body:
            "For each end `j`, the earliest start `i` with `P[i] < P[j]` gives the longest good interval ending there. At `j = 3`, `P[3] = 1`: scanning from `i = 0`, `P[0] = 0 < 1` already holds.\n\nCompute the gain: `1 - 0 = 1 > 0` → length `3 - 0 = 3`, new best. (Ends 1 and 2 gave lengths 1 and 2.)",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "prefix P",
              values: [0, 1, 2, 1, 0, -1, -2, -1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "-", right: "0", result: "1", verdict: "match", verdictText: "1 > 0 → best = 3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "j = 4: P[4] = 0 - no earlier value is smaller",
          body:
            "`P[4] = 0`. The earlier values are `0, 1, 2, 1`: the smallest is 0, and `0 < 0` is false, so no start works and `best` stays 3.\n\nThis repeated backward scan is what makes the approach quadratic.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix P",
              values: [0, 1, 2, 1, 0, -1, -2, -1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "active" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "min(0, 1, 2, 1)", op: "<", right: "0", result: "False", verdict: "too-big", verdictText: "no start i works" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "j = 7: earliest smaller is P[6] = -2 → length 1",
          body:
            "`P[7] = -1`. From the left: 0, 1, 2, 1, 0, -1 are all >= -1; only `P[6] = -2` is smaller, and it is the last possible start.\n\n`-1 - (-2) = 1 > 0` → length `7 - 6 = 1`, no improvement.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix P",
              values: [0, 1, 2, 1, 0, -1, -2, -1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "compare", 7: "active" },
              pointers: [
                { name: "i", index: 6 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-1", op: "-", right: "-2", result: "1", verdict: "match", verdictText: "1 > 0 → length 1" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The best pair was `P[3] - P[0] = 1`: days 0..2. Correct, but every end rescanned its starts.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out", 5: "out", 6: "out" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: "[9, 9, 6]" },
          ],
        },
      ],
    },
    {
      id: "first-index",
      name: "Prefix balance + first index",
      tagline: "Store the earliest index of each balance; a positive interval ending at j only needs balance P[j]-1.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "best = 0; score = 0",
        "first = {}                  # balance -> earliest index",
        "for i, h in enumerate(hours):",
        "    score += +1 if h > 8 else -1",
        "    if score > 0:",
        "        best = i + 1",
        "    elif score - 1 in first:",
        "        best = max(best, i - first[score - 1])",
        "    if score not in first:",
        "        first[score] = i",
        "return best",
      ],
      code: `def longest_wpi(hours):
    best = 0
    score = 0
    first = {}
    for i, h in enumerate(hours):
        score += 1 if h > 8 else -1
        if score > 0:
            best = i + 1
        elif score - 1 in first:
            best = max(best, i - first[score - 1])
        if score not in first:
            first[score] = i
    return best`,
      steps: [
        {
          title: "Why check score - 1?",
          body:
            "An interval `i+1..j` is good when `P[j] > P[i]`, and we want the smallest such `i`. Here is the trick: the balance changes by exactly ±1 per day, so if any value below `P[j]` was ever seen, then `P[j] - 1` was seen too - and its first occurrence is even earlier.\n\nSo store the first index of each balance in `first` and only ever look up `score - 1`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
            },
            { kind: "hash", label: "first", entries: [], emptyHint: "balance → earliest index" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "score", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: score 1 → best 1",
          body:
            "`score = 0 + 1 = 1`. It is positive, so the interval starting at day 0 works: `best = i + 1 = 1`.\n\nThen record `first[1] = 0`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "1 > 0 → best = i + 1 = 1" },
            { kind: "hash", label: "first", entries: [{ key: "1", value: "0", state: "new" }] },
          ],
        },
        {
          title: "i = 1: score 2 → best 2",
          body:
            "Another tiring day: `score = 1 + 1 = 2 > 0` → `best = i + 1 = 2`.\n\nRecord `first[2] = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 > 0 → best = 2" },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: score 1 → best 3",
          body:
            "6 hours → -1: `score = 2 - 1 = 1 > 0` → `best = i + 1 = 3`.\n\n`first[1]` already exists (index 0), and the earliest index is the useful one, so it stays 0.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "2", op: "-", right: "1", result: "1", verdict: "match", verdictText: "1 > 0 → best = 3" },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 3: score 0, lookup -1 misses",
          body:
            "0 hours → `score = 1 - 1 = 0`. Not positive, so no `i + 1` update. Look up `score - 1 = -1`: not in `first` yet → nothing.\n\nThen record the new balance: `first[0] = 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 3 },
            },
            { kind: "calc", left: "1", op: "-", right: "1", result: "0", verdict: "too-small", verdictText: "0 is not > 0" },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "0", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup -1", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "i = 4, 5: score -1, -2 - nothing to match",
          body:
            "Two non-tiring days: `score = -1`, then `-2`. Each lookup (`-2`, `-3`) misses, so only the map grows: `first[-1] = 4`, `first[-2] = 5`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 4, to: 5 },
            },
            { kind: "calc", left: "-1", op: "-", right: "1", result: "-2", verdict: "too-small", verdictText: "-2 is not > 0" },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "0", value: "3" },
                { key: "-1", value: "4", state: "new" },
                { key: "-2", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 6: score -1, -2 seen at 5 → length 1",
          body:
            "The last day is tiring: `score = -2 + 1 = -1`. Not positive; look up `score - 1 = -2` - found at index 5. Candidate length `6 - 5 = 1`; `max(3, 1) = 3`.\n\n`first[-1]` is already 4 and stays - the earliest occurrence wins.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
              window: { from: 6, to: 6 },
              connectors: [{ from: 5, to: 6, label: "first[-2] = 5", tone: "amber" }],
            },
            { kind: "calc", left: "-2", op: "+", right: "1", result: "-1", verdict: "too-small", verdictText: "-1 is not > 0" },
            { kind: "calc", label: "candidate", left: "6", op: "-", right: "5", result: "1" },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "0", value: "3" },
                { key: "-1", value: "4" },
                { key: "-2", value: "5", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "max(3, 1) = 3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "After one pass, `best = 3` - the same answer with a single scan. Every index is processed once with O(1) dictionary work: `O(n)` time, `O(n)` space.",
          pseudoLine: 11,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why looking up score - 1 is enough",
            text: "To first reach any value below P[j] the balance had to pass through P[j]-1, so its first occurrence is earlier than any other smaller value's.",
          },
          visual: [
            {
              kind: "array",
              label: "hours",
              values: [9, 9, 6, 0, 6, 6, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out", 5: "out", 6: "out" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
