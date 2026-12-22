import type { Lesson } from "../../lib/types";

export const countNumberOfTeams: Lesson = {
  question: 1395,
  statement:
    "There are `n` soldiers in a line, each with a unique rating. A team is three soldiers at indices `i < j < k` whose ratings are strictly increasing or strictly decreasing. Return the number of teams.",
  example: {
    input: "rating = [2,5,3,4,1]",
    output: "3",
    explanation: "The teams are (2,3,4), (5,3,1) and (5,4,1) - by index triples (0,2,3), (1,2,4) and (1,3,4).",
  },
  tags: ["Array", "Dynamic Programming", "Binary Indexed Tree"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Three nested loops over every index triple, checking both monotonic chains each time.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "teams = 0",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        for k in range(j + 1, n):",
        "            if rating[i] < rating[j] < rating[k]:",
        "                teams += 1",
        "            elif rating[i] > rating[j] > rating[k]:",
        "                teams += 1",
        "return teams",
      ],
      code: `def num_teams(rating):
    n = len(rating)
    teams = 0
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if rating[i] < rating[j] < rating[k]:
                    teams += 1
                elif rating[i] > rating[j] > rating[k]:
                    teams += 1
    return teams`,
      steps: [
        {
          title: "Enumerate every triple",
          body:
            "A team is three indices `i < j < k` in that order. Three nested loops visit every such triple exactly once, so nothing is missed and nothing is double-counted.\n\nStart on `(0, 1, 2)` with `teams = 0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "teams", value: "0" }] },
          ],
        },
        {
          title: "(0,1,2): 2 < 5 but 5 < 3 fails",
          body:
            "Check the increasing chain first: `2 < 5` is true, but `5 < 3` is false, so the chain breaks. The decreasing chain starts with `2 > 5`, also false.\n\nNo team - move on.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 1, label: "2 < 5", tone: "mint" },
                { from: 1, to: 2, label: "5 < 3?", tone: "muted" },
              ],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True" },
            { kind: "calc", left: "5", op: "<", right: "3", result: "False", verdictText: "chain breaks" },
            { kind: "vars", items: [{ name: "teams", value: "0" }] },
          ],
        },
        {
          title: "(0,1,3) and (0,1,4) also fail",
          body:
            "With `i = 0, j = 1` fixed, `2 < 5` stays true for every `k`, but `5 < 4` and `5 < 1` are both false - and `2 > 5` is false, so nothing decreasing either.\n\n`j = 1` never forms a team with `i = 0`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "active", 1: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "5 < 4?", tone: "muted" }],
            },
            { kind: "calc", left: "5", op: "<", right: "4", result: "False", verdictText: "and 5 < 1 is false too" },
            { kind: "vars", items: [{ name: "teams", value: "0" }] },
          ],
        },
        {
          title: "(0,2,3): 2 < 3 < 4 → team",
          body:
            "Now `j = 2`: `2 < 3` is true and `3 < 4` is true - a strictly increasing team. `teams` becomes 1.\n\nIn values this triple is `(2, 3, 4)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "found", 2: "found", 3: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
                { name: "k", index: 3, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 2, label: "2 < 3", tone: "mint" },
                { from: 2, to: 3, label: "3 < 4", tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "<", right: "4", result: "True", verdict: "match", verdictText: "increasing team" },
            { kind: "vars", items: [{ name: "teams", value: "1", state: "found" }] },
          ],
        },
        {
          title: "(0,2,4) and (0,3,4) fail",
          body:
            "`k = 4` holds 1, the smallest value: `3 < 1` is false. Then `j = 3`: `2 < 4` is true but `4 < 1` is false.\n\nNo decreasing team either, since `2 > 4` and `2 > 3` are false.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "active", 3: "compare", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
                { name: "k", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 4, label: "4 < 1?", tone: "muted" }],
            },
            { kind: "calc", left: "4", op: "<", right: "1", result: "False" },
            { kind: "vars", items: [{ name: "teams", value: "1" }] },
          ],
        },
        {
          title: "(1,2,3): 5 > 3 but 3 > 4 fails",
          body:
            "`i` advances to 1 (value 5). The increasing chain fails immediately (`5 < 3` is false), while the decreasing chain gets one link: `5 > 3` true, `3 > 4` false.\n\nStill no team.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 1: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
                { name: "k", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "5 > 3", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: ">", right: "3", result: "True" },
            { kind: "calc", left: "3", op: ">", right: "4", result: "False", verdictText: "decreasing chain breaks" },
            { kind: "vars", items: [{ name: "teams", value: "1" }] },
          ],
        },
        {
          title: "(1,2,4): 5 > 3 > 1 → team",
          body:
            "`5 > 3` and `3 > 1` are both true - a strictly decreasing team. `teams` becomes 2.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 1: "found", 2: "found", 4: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
                { name: "k", index: 4, tone: "mint" },
              ],
              connectors: [
                { from: 1, to: 2, label: "5 > 3", tone: "mint" },
                { from: 2, to: 4, label: "3 > 1", tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: ">", right: "1", result: "True", verdict: "match", verdictText: "decreasing team" },
            { kind: "vars", items: [{ name: "teams", value: "2", state: "found" }] },
          ],
        },
        {
          title: "(1,3,4): 5 > 4 > 1 → team",
          body:
            "`j = 3` (value 4): `5 > 4` and `4 > 1` - another decreasing team. `teams` becomes 3.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 1: "found", 3: "found", 4: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
                { name: "k", index: 4, tone: "mint" },
              ],
              connectors: [
                { from: 1, to: 3, label: "5 > 4", tone: "mint" },
                { from: 3, to: 4, label: "4 > 1", tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: ">", right: "1", result: "True", verdict: "match", verdictText: "decreasing team" },
            { kind: "vars", items: [{ name: "teams", value: "3", state: "found" }] },
          ],
        },
        {
          title: "(2,3,4): 3 < 4 but 4 < 1 fails",
          body:
            "The last triple, `i = 2` (value 3). Increasing: `3 < 4` true, `4 < 1` false. Decreasing: `3 > 4` false.\n\nAll triples are exhausted.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 2: "active", 3: "compare", 4: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
                { name: "k", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 4, label: "4 < 1?", tone: "muted" }],
            },
            { kind: "calc", left: "4", op: "<", right: "1", result: "False" },
            { kind: "vars", items: [{ name: "teams", value: "3" }] },
          ],
        },
        {
          title: "Return teams = 3",
          body:
            "Three teams: `(2,3,4)`, `(5,3,1)` and `(5,4,1)`. The count is right, but the triple loop is O(n³) - for `n = 1000` that is about 166 million checks.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n³) time · O(1) space" }],
        },
      ],
    },
    {
      id: "middle-soldier",
      name: "Middle soldier",
      tagline: "Each team has exactly one middle - classify the soldiers left and right of it, then multiply.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "teams = 0",
        "for j in range(1, n - 1):",
        "    left_less = left_greater = 0",
        "    right_less = right_greater = 0",
        "    for i in range(j):",
        "        if rating[i] < rating[j]:",
        "            left_less += 1",
        "        else:",
        "            left_greater += 1",
        "    for k in range(j + 1, n):",
        "        if rating[k] < rating[j]:",
        "            right_less += 1",
        "        else:",
        "            right_greater += 1",
        "    teams += left_less * right_greater + left_greater * right_less",
        "return teams",
      ],
      code: `def num_teams(rating):
    n = len(rating)
    teams = 0
    for j in range(1, n - 1):
        left_less = left_greater = 0
        right_less = right_greater = 0
        for i in range(j):
            if rating[i] < rating[j]:
                left_less += 1
            else:
                left_greater += 1
        for k in range(j + 1, n):
            if rating[k] < rating[j]:
                right_less += 1
            else:
                right_greater += 1
        teams += left_less * right_greater + left_greater * right_less
    return teams`,
      steps: [
        {
          title: "j = 1 · count the left side",
          body:
            "Every team has exactly one middle soldier `j`. Fix `j = 1` (rating 5) and classify the soldiers left of it: one is smaller (2), none is greater.\n\nSo `left_less = 1`, `left_greater = 0`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "j", index: 1 },
                { name: "i", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "left_less", value: "1", state: "new" },
                { name: "left_greater", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 1 · count the right side",
          body:
            "Now the right side: 3, 4 and 1 are all smaller than 5, none is greater. `right_less = 3`, `right_greater = 0`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 1: "active", 2: "compare", 3: "compare", 4: "compare" },
              pointers: [{ name: "j", index: 1 }],
              window: { from: 2, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "right_less", value: "3", state: "new" },
                { name: "right_greater", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 1 · combine: 1×0 + 0×3 = 0",
          body:
            "An increasing team through `j` pairs a smaller soldier on the left with a greater one on the right: `left_less × right_greater`. A decreasing team pairs `left_greater × right_less`.\n\nHere both products are 0 - 5 is the biggest value, so it can never be a middle. `teams` stays 0.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "1 × 0", op: "+", right: "0 × 3", result: "0" },
            { kind: "vars", items: [{ name: "teams", value: "0" }] },
          ],
        },
        {
          title: "j = 2 · left: 2 is less, 5 is greater",
          body:
            "Move to `j = 2` (rating 3). The left values are 2 and 5: `2 < 3` → `left_less = 1`; `5 > 3` → `left_greater = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "compare", 1: "compare", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True" },
            { kind: "calc", left: "5", op: ">", right: "3", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "left_less", value: "1", state: "new" },
                { name: "left_greater", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 2 · right: 4 greater, 1 less",
          body:
            "The right values are 4 and 1: `4 > 3` → `right_greater = 1`; `1 < 3` → `right_less = 1`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 2: "active", 3: "compare", 4: "compare" },
              pointers: [{ name: "j", index: 2 }],
              window: { from: 3, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "right_less", value: "1", state: "new" },
                { name: "right_greater", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 2 · 1×1 + 1×1 = 2",
          body:
            "Increasing: `left_less × right_greater = 1 × 1 = 1` → `(2, 3, 4)`. Decreasing: `left_greater × right_less = 1 × 1 = 1` → `(5, 3, 1)`.\n\n`teams = 0 + 2 = 2`.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "1 × 1", op: "+", right: "1 × 1", result: "2" },
            { kind: "vars", items: [{ name: "teams", value: "2", state: "found" }] },
          ],
        },
        {
          title: "j = 3 · left: 2 and 3 less, 5 greater",
          body:
            "`j = 3` (rating 4): the left values are 2, 5, 3 - two are smaller (2, 3), one is greater (5).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left_less", value: "2", state: "new" },
                { name: "left_greater", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 3 · right: only 1, and it is less",
          body:
            "The only soldier right of 4 is 1: `1 < 4` → `right_less = 1`, `right_greater = 0`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 3: "active", 4: "compare" },
              pointers: [{ name: "j", index: 3 }],
              window: { from: 4, to: 4 },
            },
            { kind: "calc", left: "1", op: "<", right: "4", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "right_less", value: "1", state: "new" },
                { name: "right_greater", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 3 · 2×0 + 1×1 = 1",
          body:
            "Increasing: `2 × 0 = 0`. Decreasing: `1 × 1 = 1` → `(5, 4, 1)`.\n\n`teams = 2 + 1 = 3`.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "2 × 0", op: "+", right: "1 × 1", result: "1" },
            { kind: "vars", items: [{ name: "teams", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every team has exactly one middle, so summing over all middles counts each team once. Same answer as brute force, but each `j` scans the array only twice: O(n²) instead of O(n³).",
          pseudoLine: 16,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(1) space" }],
        },
      ],
    },
    {
      id: "fenwick",
      name: "Fenwick tree",
      tagline: "A Fenwick tree answers 'how many seen values are below r' in O(log n), so the middle counts cost O(n log n) total.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "rank[v] = 1-based position of v among sorted ratings",
        "bit = empty Fenwick tree",
        "teams = 0",
        "for j, r in enumerate(rating):",
        "    less_l = count of inserted values < r",
        "    greater_l = j - less_l",
        "    less_r = (rank[r] - 1) - less_l",
        "    greater_r = (n - 1 - j) - less_r",
        "    teams += less_l * greater_r + greater_l * less_r",
        "    insert r into bit",
        "return teams",
      ],
      code: `def num_teams(rating):
    n = len(rating)
    rank = {v: i + 1 for i, v in enumerate(sorted(rating))}
    bit = [0] * (n + 1)
    teams = 0
    for j, r in enumerate(rating):
        pos = rank[r]
        i, less_l = pos - 1, 0
        while i > 0:
            less_l += bit[i]
            i -= i & -i
        greater_l = j - less_l
        less_r = (pos - 1) - less_l
        greater_r = (n - 1 - j) - less_r
        teams += less_l * greater_r + greater_l * less_r
        i = pos
        while i <= n:
            bit[i] += 1
            i += i & -i
    return teams`,
      steps: [
        {
          title: "Rank every rating",
          body:
            "Sorting assigns each value a 1-based rank: `rank[1] = 1` (smallest), ..., `rank[5] = 5`. In general this compresses any ratings into `1..n`.\n\nWhy care? `rank[r] - 1` is how many ratings are smaller than `r` overall. If `less_l` of them are on the left, the rest must be on the right: `less_r = (rank[r] - 1) - less_l`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
            },
            {
              kind: "hash",
              label: "rank",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "3" },
                { key: "4", value: "4" },
                { key: "5", value: "5" },
              ],
            },
          ],
        },
        {
          title: "j = 0 · r = 2: nothing on the left",
          body:
            "The Fenwick tree is empty, so the prefix query gives `less_l = 0`. Then `greater_l = 0 - 0 = 0`, `less_r = (2 - 1) - 0 = 1`, `greater_r = 4 - 1 = 3`.\n\n`teams += 0 × 3 + 0 × 1 = 0` - then 2 is inserted.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "hash", label: "in the tree (before j)", entries: [], emptyHint: "no values yet" },
            {
              kind: "vars",
              items: [
                { name: "less_l", value: "0" },
                { name: "greater_l", value: "0 − 0 = 0" },
                { name: "less_r", value: "1 − 0 = 1" },
                { name: "greater_r", value: "4 − 1 = 3" },
              ],
            },
            { kind: "calc", left: "0 × 3", op: "+", right: "0 × 1", result: "0" },
          ],
        },
        {
          title: "j = 1 · r = 5: query(<5) = 1",
          body:
            "The tree holds {2}; the prefix query for values below 5 reads that single count → `less_l = 1`. Then `greater_l = 1 - 1 = 0`, `less_r = 4 - 1 = 3`, `greater_r = 3 - 3 = 0`.\n\n`teams += 1 × 0 + 0 × 3 = 0`, then 5 is inserted.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "hash", label: "in the tree (before j)", entries: [{ key: "2", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "less_l", value: "1" },
                { name: "greater_l", value: "1 − 1 = 0" },
                { name: "less_r", value: "4 − 1 = 3" },
                { name: "greater_r", value: "3 − 3 = 0" },
              ],
            },
            { kind: "calc", left: "1 × 0", op: "+", right: "0 × 3", result: "0" },
          ],
        },
        {
          title: "j = 2 · r = 3: query(<3) = 1",
          body:
            "The tree holds {2, 5}. Values below 3 in it: just 2 → `less_l = 1`. Then `greater_l = 2 - 1 = 1`, `less_r = 2 - 1 = 1`, `greater_r = 2 - 1 = 1`.\n\n`teams += 1 × 1 + 1 × 1 = 2` - the first two teams. Insert 3.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "hash",
              label: "in the tree (before j)",
              entries: [
                { key: "2", value: "✓" },
                { key: "5", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "less_l", value: "1" },
                { name: "greater_l", value: "2 − 1 = 1" },
                { name: "less_r", value: "2 − 1 = 1" },
                { name: "greater_r", value: "2 − 1 = 1" },
              ],
            },
            { kind: "calc", left: "1 × 1", op: "+", right: "1 × 1", result: "2" },
            { kind: "vars", items: [{ name: "teams", value: "2", state: "found" }] },
          ],
        },
        {
          title: "j = 3 · query(3) hops 3 → 2 → 0",
          body:
            "The tree holds {2, 5, 3}, so the Fenwick array is `bit = [0, 1, 1, 2, 1]` for indices 1..5.\n\nA prefix query for 3 starts at `i = 3`: add `bit[3] = 1`, jump to `3 - 1 = 2`: add `bit[2] = 1`, jump to `2 - 2 = 0` and stop. Total `less_l = 2` - exactly the values 2 and 3.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bit",
              values: [0, 1, 1, 2, 1],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 2: "active", 1: "compare" },
              caption: "read bit[3], then bit[2]",
            },
            { kind: "vars", items: [{ name: "less_l", value: "2", state: "new" }] },
          ],
        },
        {
          title: "j = 3 · r = 4: 2×0 + 1×1 = 1",
          body:
            "With `less_l = 2`: `greater_l = 3 - 2 = 1`, `less_r = 3 - 2 = 1`, `greater_r = 1 - 1 = 0`.\n\n`teams += 2 × 0 + 1 × 1 = 1` → 3. Insert 4.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "hash",
              label: "in the tree (before j)",
              entries: [
                { key: "2", value: "✓" },
                { key: "5", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "greater_l", value: "3 − 2 = 1" },
                { name: "less_r", value: "3 − 2 = 1" },
                { name: "greater_r", value: "1 − 1 = 0" },
              ],
            },
            { kind: "calc", left: "2 × 0", op: "+", right: "1 × 1", result: "1" },
            { kind: "vars", items: [{ name: "teams", value: "3", state: "found" }] },
          ],
        },
        {
          title: "j = 4 · r = 1: nothing smaller",
          body:
            "The query for values below 1 returns 0. Then `greater_l = 4 - 0 = 4`, `less_r = 0 - 0 = 0`, `greater_r = 0 - 0 = 0`.\n\n`teams += 0 × 0 + 4 × 0 = 0`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "rating",
              values: [2, 5, 3, 4, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            {
              kind: "hash",
              label: "in the tree (before j)",
              entries: [
                { key: "2", value: "✓" },
                { key: "5", value: "✓" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "greater_l", value: "4 − 0 = 4" },
                { name: "less_r", value: "0 − 0 = 0" },
                { name: "greater_r", value: "0 − 0 = 0" },
              ],
            },
            { kind: "calc", left: "0 × 0", op: "+", right: "4 × 0", result: "0" },
          ],
        },
        {
          title: "Return 3",
          body:
            "Each prefix query walks at most `log₂ n` tree cells, and so does each insert - the whole pass is O(n log n), better than O(n²) for large `n`.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
  ],
};
