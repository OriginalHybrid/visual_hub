import type { Lesson } from "../../lib/types";

export const rankTeamsByVotes: Lesson = {
  question: 1366,
  statement:
    "Each vote is a ranked ballot listing every team in order of preference. Rank the teams by the number of first-place votes, then second-place votes, and so on; teams still tied are ordered alphabetically. Return the teams as one string.",
  example: {
    input: 'votes = ["ABC","ACB","ABC","ACB","ACB"]',
    output: '"ACB"',
    explanation:
      "C leads with 3 first-place votes. A has 2 first places and B has 0, so A is second and B last.",
  },
  tags: ["Array", "Hash Table", "String", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every pair of teams, recount the ballots rank by rank - the ranking rule, taken literally.",
      time: "O(n · m³)",
      space: "O(m)",
      pseudocode: [
        "teams = list(votes[0])",
        "def beats(a, b):",
        "    for r in range(m):",
        "        ca = votes with a at rank r",
        "        cb = votes with b at rank r",
        "        if ca != cb: return ca > cb",
        "    return a < b",
        "order = []",
        "while teams:",
        "    best = teams[0]",
        "    for t in teams:",
        "        if beats(t, best): best = t",
        "    order.append(best)",
        "    teams.remove(best)",
        'return "".join(order)',
      ],
      code: `def rank_teams(votes):
    teams = list(votes[0])
    def beats(a, b):
        for r in range(len(votes[0])):
            ca = sum(1 for v in votes if v[r] == a)
            cb = sum(1 for v in votes if v[r] == b)
            if ca != cb:
                return ca > cb
        return a < b
    order = []
    while teams:
        best = teams[0]
        for t in teams:
            if beats(t, best):
                best = t
        order.append(best)
        teams.remove(best)
    return "".join(order)`,
      steps: [
        {
          title: "Teams are the letters of votes[0]",
          body:
            "Every ballot lists the same teams, so `votes[0]` gives them all: A, B, C. `order` starts empty and `teams` holds everyone unranked.\n\nThe plan: pick the best remaining team, append it, remove it, repeat.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "votes", values: ["ABC", "ACB", "ABC", "ACB", "ACB"] },
            { kind: "array", label: "teams", chars: true, values: ["A", "B", "C"] },
            { kind: "vars", items: [{ name: "order", value: "[]" }] },
          ],
        },
        {
          title: "beats(B, A) · count first places",
          body:
            "`best` starts as A. Compare B against it rank by rank. At rank `r = 0` (first place) we count ballots where A is first - 2, both 'ABC' - and where B is first - 0.\n\nCompute both counts before deciding anything.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "votes (rows = ballots, columns = rank)",
              rows: [
                ["A", "B", "C"],
                ["A", "C", "B"],
                ["A", "B", "C"],
                ["A", "C", "B"],
                ["A", "C", "B"],
              ],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "compare", "3,0": "compare", "4,0": "compare" },
              caption: "r = 0: counting first-place votes for A and B",
            },
            {
              kind: "hash",
              label: "first-place votes",
              entries: [
                { key: "A", value: "2", state: "active" },
                { key: "B", value: "0" },
              ],
            },
          ],
        },
        {
          title: "2 ≠ 0 → A wins, best stays A",
          body:
            "The counts differ, so rank 0 already decides: `return ca > cb` gives `2 > 0` = True for A. B does not beat A, so `best` stays A.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "votes",
              rows: [
                ["A", "B", "C"],
                ["A", "C", "B"],
                ["A", "B", "C"],
                ["A", "C", "B"],
                ["A", "C", "B"],
              ],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "compare", "3,0": "compare", "4,0": "compare" },
            },
            { kind: "calc", left: "2", op: "≠", right: "0", result: "True" },
            { kind: "vars", items: [{ name: "best", value: "A", state: "found" }] },
          ],
        },
        {
          title: "beats(C, A): 3 first places beat 2",
          body:
            "Now compare C with the best. C is first in the three 'ACB' ballots → 3, A has 2. The counts differ, and `3 > 2` is True, so C beats A and `best` becomes C.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "votes",
              rows: [
                ["A", "B", "C"],
                ["A", "C", "B"],
                ["A", "B", "C"],
                ["A", "C", "B"],
                ["A", "C", "B"],
              ],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "compare", "3,0": "compare", "4,0": "compare" },
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "best", value: "C", state: "found" }] },
          ],
        },
        {
          title: "C wins round 1: order = [C]",
          body:
            "No remaining team beats C, so it is appended to `order` and removed from `teams`: `order = [C]`, `teams = [A, B]`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "teams",
              chars: true,
              values: ["A", "B", "C"],
              states: { 0: "muted", 1: "muted", 2: "found" },
            },
            { kind: "vars", items: [{ name: "order", value: "[C]", state: "new" }] },
          ],
        },
        {
          title: "Round 2: B loses to A again",
          body:
            "`teams = [A, B]`, so `best = A`. Comparing B with A recounts first places: 2 vs 0 → A stays. `order = [C, A]`.\n\nEvery comparison rescans all ballots - that is the brute-force cost.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "teams",
              chars: true,
              values: ["A", "B", "C"],
              states: { 0: "found", 1: "active", 2: "out" },
            },
            { kind: "calc", left: "2", op: ">", right: "0", result: "True" },
            { kind: "vars", items: [{ name: "order", value: "[C, A]", state: "new" }] },
          ],
        },
        {
          title: "Last team: order = [C, A, B]",
          body:
            "Only B is left - nothing to compare against - so it is appended directly. `teams` is now empty and the while loop ends.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "teams",
              chars: true,
              values: ["A", "B", "C"],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "vars", items: [{ name: "order", value: "[C, A, B]", state: "new" }] },
          ],
        },
        {
          title: "Join → ACB",
          body:
            "`order` already is the ranking, so joining gives 'ACB'. Same result as the rules predict: C has the most first places, and A beats B on first places.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"ACB"',
              sub: "O(n · m³) time · O(m) space",
            },
          ],
        },
      ],
    },
    {
      id: "count-matrix-comparator",
      name: "Count matrix + comparator",
      tagline: "Count every rank once into a table, then compare two teams by walking their rows.",
      time: "O(n·m + m² log m)",
      space: "O(m²)",
      pseudocode: [
        "count = {team: [0]*m for team in votes[0]}",
        "for vote in votes:",
        "    for r, team in enumerate(vote):",
        "        count[team][r] += 1",
        "def compare(a, b):",
        "    for r in range(m):",
        "        if count[a][r] != count[b][r]:",
        "            return count[b][r] - count[a][r]",
        "    return -1 if a < b else 1",
        'return "".join(sorted(votes[0], key=cmp_to_key(compare)))',
      ],
      code: `from functools import cmp_to_key
def rank_teams(votes):
    m = len(votes[0])
    count = {t: [0] * m for t in votes[0]}
    for vote in votes:
        for r, team in enumerate(vote):
            count[team][r] += 1
    def compare(a, b):
        for r in range(m):
            if count[a][r] != count[b][r]:
                return count[b][r] - count[a][r]
        return -1 if a < b else 1
    return "".join(sorted(votes[0], key=cmp_to_key(compare)))`,
      steps: [
        {
          title: "One pass builds the count table",
          body:
            "`count[team][r]` = how many ballots place `team` at rank r. Five ballots, so every row sums to 5.\n\nA: [2, 0, 0] · B: [0, 2, 3] · C: [3, 3, 2]. This is the only time the ballots are read.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "count",
              rows: [
                ["team", "1st", "2nd", "3rd"],
                ["A", 2, 0, 0],
                ["B", 0, 2, 3],
                ["C", 3, 3, 2],
              ],
              caption: "row = team, column = rank, cell = number of ballots",
            },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "votes", value: "5" }] },
          ],
        },
        {
          title: "compare(A, B): rank 0 differs",
          body:
            "The comparator walks ranks left to right. At `r = 0`: `count[A][0] = 2`, `count[B][0] = 0` - different, so stop here.\n\nThe next line turns that into an ordering: `count[b][r] - count[a][r]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "count",
              rows: [
                ["team", "1st", "2nd", "3rd"],
                ["A", 2, 0, 0],
                ["B", 0, 2, 3],
                ["C", 3, 3, 2],
              ],
              states: { "1,1": "compare", "2,1": "compare" },
            },
            { kind: "calc", left: "2", op: "≠", right: "0", result: "True" },
          ],
        },
        {
          title: "Return 0 − 2 = −2 → A first",
          body:
            "A negative return value tells `sorted` that A must come before B. If the roles were reversed the value would be positive.\n\nSo A is ranked ahead of B.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "0", op: "−", right: "2", result: "−2" },
            { kind: "vars", items: [{ name: "negative means", value: "A before B", state: "new" }] },
          ],
        },
        {
          title: "compare(C, A): 2 − 3 = −1 → C first",
          body:
            "At rank 0, A has 2 first places and C has 3. Called as `compare(C, A)`, the return is `count[A][0] - count[C][0] = 2 - 3 = -1`.\n\nNegative means the first argument (C) ranks ahead of A.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "count",
              rows: [
                ["team", "1st", "2nd", "3rd"],
                ["A", 2, 0, 0],
                ["B", 0, 2, 3],
                ["C", 3, 3, 2],
              ],
              states: { "1,1": "compare", "3,1": "compare" },
            },
            { kind: "calc", left: "2", op: "−", right: "3", result: "−1" },
          ],
        },
        {
          title: "A full tie falls through to the letters",
          body:
            "If every rank count matched, the loop ends and the letters decide: `return -1 if a < b else 1`, keeping alphabetical order. Our three teams never tie, but the rule must exist.\n\nMini example: votes `['AB', 'BA']` tie 1-1 on both ranks, so 'AB' is returned.",
          pseudoLine: 9,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why -1 and 1?",
            text: "cmp_to_key expects a negative number when the first argument should come first, a positive one when it should come last.",
          },
          visual: [
            { kind: "array", label: "letters", chars: true, values: ["A", "B"], states: { 0: "found", 1: "compare" } },
            { kind: "calc", left: "A", op: "<", right: "B", result: "True" },
            { kind: "vars", items: [{ name: "return", value: "−1 → A first" }] },
          ],
        },
        {
          title: "Sorted with the comparator → ACB",
          body:
            "`sorted` calls `compare` as needed and produces C, A, B; joining gives 'ACB'.\n\nEach comparison is O(m) and there are O(m log m) of them, after the O(n·m) counting pass.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sorted teams",
              chars: true,
              values: ["C", "A", "B"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"ACB"', sub: "O(n·m + m² log m) time · O(m²) space" },
          ],
        },
      ],
    },
    {
      id: "count-matrix-sort-key",
      name: "Count matrix + sort key",
      tagline: "Same table, but turn each team into a tuple key and let Python compare tuples.",
      time: "O(n·m + m² log m)",
      space: "O(m²)",
      pseudocode: [
        "count = {team: [0]*m for team in votes[0]}",
        "for vote in votes:",
        "    for r, team in enumerate(vote):",
        "        count[team][r] += 1",
        "def key(team):",
        "    return tuple(-c for c in count[team]) + (team,)",
        'return "".join(sorted(votes[0], key=key))',
      ],
      code: `def rank_teams(votes):
    m = len(votes[0])
    count = {t: [0] * m for t in votes[0]}
    for vote in votes:
        for r, team in enumerate(vote):
            count[team][r] += 1
    def key(team):
        return tuple(-c for c in count[team]) + (team,)
    return "".join(sorted(votes[0], key=key))`,
      steps: [
        {
          title: "Build the same count table",
          body:
            "Exactly the same counting pass as before: `count[team][r]` counts rank-r placements. A: [2, 0, 0] · B: [0, 2, 3] · C: [3, 3, 2].",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "count",
              rows: [
                ["team", "1st", "2nd", "3rd"],
                ["A", 2, 0, 0],
                ["B", 0, 2, 3],
                ["C", 3, 3, 2],
              ],
              states: { "1,1": "found", "2,2": "found", "3,1": "found" },
            },
          ],
        },
        {
          title: "Key(A): negate every count",
          body:
            "`sorted` orders ascending, but more votes should come FIRST - so flip the signs: a bigger count becomes a smaller (more negative) number.\n\nFor A: [2, 0, 0] → [−2, 0, 0].",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "−count[A]",
              items: [
                { name: "rank 0", value: "−2", state: "new" },
                { name: "rank 1", value: "0" },
                { name: "rank 2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Append the letter: key(A)",
          body:
            "The team letter is appended as the final tuple element. It only matters when all rank counts are equal - exactly the alphabetical tie-break.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "key",
              items: [{ name: "A", value: "(−2, 0, 0, 'A')", state: "found" }],
            },
          ],
        },
        {
          title: "Keys for B and C",
          body:
            "B: [0, 2, 3] → (0, −2, −3, 'B'). C: [3, 3, 2] → (−3, −3, −2, 'C').\n\nEach key packs the whole ranking rule into one comparable value.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "key(team)",
              entries: [
                { key: "A", value: "(−2, 0, 0, 'A')" },
                { key: "B", value: "(0, −2, −3, 'B')", state: "active" },
                { key: "C", value: "(−3, −3, −2, 'C')", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Tuple order: compare rank 0 first",
          body:
            "Tuple comparison is lexicographic: the first element decides first. −3 < −2 < 0, so C comes before A, and A before B.\n\nThe letter only gets compared if every count is equal.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "−3", op: "<", right: "−2", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "C first places", value: "3" },
                { name: "A first places", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Sorted → C, A, B → ACB",
          body:
            "Sorting the keys ascending puts C first, then A, then B. Join the letters: 'ACB'.\n\nThis is the reference solution - the comparator from the previous approach, compressed into a key.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted teams",
              chars: true,
              values: ["C", "A", "B"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"ACB"', sub: "O(n·m + m² log m) time · O(m²) space" },
          ],
        },
      ],
    },
  ],
};
