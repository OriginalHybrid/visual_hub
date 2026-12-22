import type { Lesson } from "../../lib/types";

export const handshakesThatDontCross: Lesson = {
  question: 1259,
  statement:
    "`numPeople` people stand around a circle and each person shakes hands with exactly one other person, so there are `numPeople / 2` handshakes. Return the number of ways this can happen with no two handshakes crossing, modulo 10⁹ + 7. A handshake is a chord of the circle, and two chords cross when their endpoints alternate around it.",
  example: {
    input: "numPeople = 4",
    output: "2",
    explanation:
      "Pairing 0-1 with 2-3, and pairing 0-3 with 1-2, are both crossing-free; 0-2 with 1-3 crosses. For numPeople = 6 the answer is 5.",
  },
  tags: ["Math", "Dynamic Programming"],
  approaches: [
    {
      id: "enumerate",
      name: "Enumerate every matching",
      tagline: "List every way to pair the people, reject the ones with crossing chords, count the survivors.",
      time: "O((2n−1)!! · n²)",
      space: "O(n)",
      pseudocode: [
        "ways = 0",
        "for every perfect matching m of 0..2n-1:",
        "    crossed = 0",
        "    for each pair of handshakes (a, b), (c, d) in m:",
        "        if a < c < b < d or c < a < d < b:",
        "            crossed += 1",
        "    if crossed == 0:",
        "        ways += 1",
        "return ways % (10**9 + 7)",
      ],
      code: `def number_of_ways(num_people):
    def crossings(m):
        return sum(a < c < b < d or c < a < d < b
                   for i, (a, b) in enumerate(m)
                   for c, d in m[i + 1:])

    def all_matchings(people):
        if not people:
            yield []
            return
        for j in range(1, len(people)):
            rest = people[1:j] + people[j + 1:]
            for m in all_matchings(rest):
                yield [(people[0], people[j])] + m

    ways = 0
    for m in all_matchings(list(range(num_people))):
        if crossings(m) == 0:
            ways += 1
    return ways % (10**9 + 7)`,
      steps: [
        {
          title: "4 people → 3 matchings",
          body:
            "Every person shakes exactly one hand, so a candidate answer is a perfect matching of `0..numPeople-1`. Person 0 picks one of the other 3, and the remaining 2 people must pair up: `3 · 1 = 3` matchings in total.\n\nWe check each one for crossing chords and count the survivors.",
          pseudoLine: 2,
          codeLine: 17,
          visual: [
            { kind: "array", label: "people", values: [0, 1, 2, 3], caption: "positions around the circle" },
            {
              kind: "vars",
              items: [
                { name: "numPeople", value: "4" },
                { name: "handshakes", value: "2" },
                { name: "matchings", value: "3 · 1 = 3" },
              ],
            },
          ],
        },
        {
          title: "Matching 1: (0-1) and (2-3)",
          body:
            "First candidate: 0 with 1, and 2 with 3. Two chords cross exactly when their endpoints alternate: `a < c < b < d` or `c < a < d < b`.\n\nTest (0,1) against (2,3): `0 < 2 < 1 < 3`? No. `2 < 0 < 3 < 1`? No - the intervals are disjoint.",
          pseudoLine: 5,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "active", 1: "compare", 2: "active", 3: "compare" },
              connectors: [
                { from: 0, to: 1, label: "0-1" },
                { from: 2, to: 3, label: "2-3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "0 < 2 < 1 < 3", value: "no" },
                { name: "2 < 0 < 3 < 1", value: "no" },
              ],
            },
          ],
        },
        {
          title: "No cross → ways = 1",
          body:
            "Neither alternation test fired, so `crossed` stays 0 and the matching is accepted: `ways` goes from 0 to 1.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 1, label: "0-1", tone: "mint" },
                { from: 2, to: 3, label: "2-3", tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "crossed", value: "0" },
                { name: "ways", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Matching 2: (0-2) and (1-3)",
          body:
            "Next candidate: 0 with 2, and 1 with 3. Run the alternation test again: `a < c < b < d` becomes `0 < 1 < 2 < 3` - true!\n\nSo these two chords do cross.",
          pseudoLine: 5,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "active", 1: "compare", 2: "active", 3: "compare" },
              connectors: [
                { from: 0, to: 2, label: "0-2", tone: "amber" },
                { from: 1, to: 3, label: "1-3", tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "0 < 1 < 2 < 3", value: "yes → crossed", state: "found" }],
            },
          ],
        },
        {
          title: "Crossed → discard",
          body:
            "The test fired, so `crossed` becomes 1. The `if crossed == 0` check fails and this matching is skipped - `ways` stays 1.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              connectors: [
                { from: 0, to: 2, tone: "muted" },
                { from: 1, to: 3, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "crossed", value: "1", state: "muted" },
                { name: "ways", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Matching 3: (0-3) and (1-2)",
          body:
            "Last candidate: 0 with 3 (the chord across the top) and 1 with 2 nested underneath. Nested chords do **not** cross: `0 < 1 < 3 < 2`? No. `1 < 0 < 2 < 3`? No.\n\nAccepted - `ways` becomes 2.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 3, label: "0-3", tone: "mint" },
                { from: 1, to: 2, label: "1-2", tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "crossed", value: "0" },
                { name: "ways", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "All three matchings checked, 2 survived - so `number_of_ways(4) = 2`. For 6 people there are 15 matchings and 5 survive.\n\nListing every matching grows factorially, so the next approaches count without enumerating.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "matchings checked",
              entries: [
                { key: "(0-1)(2-3)", value: "no cross", state: "found" },
                { key: "(0-2)(1-3)", value: "crossed", state: "muted" },
                { key: "(0-3)(1-2)", value: "no cross", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "numPeople = 4 · 6 people would give 5" },
          ],
        },
      ],
    },
    {
      id: "catalan-dp",
      name: "Catalan DP",
      tagline: "Person 0 splits the circle into two smaller circles - combine their counts.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * (n + 1)",
        "dp[0] = 1",
        "for k in 1..n:",
        "    for left in 0..k-1:",
        "        right = k - 1 - left",
        "        dp[k] += dp[left] * dp[right]",
        "    dp[k] %= 10**9 + 7",
        "return dp[n]",
      ],
      code: `def number_of_ways(num_people):
    MOD = 10**9 + 7
    n = num_people // 2
    dp = [0] * (n + 1)
    dp[0] = 1
    for k in range(1, n + 1):
        for left in range(k):
            right = k - 1 - left
            dp[k] = (dp[k] + dp[left] * dp[right]) % MOD
    return dp[n]`,
      steps: [
        {
          title: "Person 0 splits the circle",
          body:
            "Person 0 must shake someone's hand. That chord cuts the circle into two arcs, and each arc must hold an **even** number of people - otherwise someone inside is left without a partner. So if the left arc holds `left` pairs, the right arc holds `k - 1 - left` pairs, and the two arcs are independent.\n\nThat gives `dp[k] = Σ dp[left] · dp[right]`, with `dp[0] = 1` (an empty circle has exactly one way: do nothing).",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found" },
              caption: "dp[k] = ways for k handshake pairs",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3 (6 people)" },
                { name: "dp[0]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "k = 1: dp[0] · dp[0] = 1",
          body:
            "One pair of people: person 0's partner leaves 0 pairs on each side. Compute the product first: `dp[0] · dp[0] = 1 · 1 = 1`.\n\nSo `dp[1] = 1` - a single handshake is one way.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "dp[left] · dp[right]", left: "1", op: "×", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "dp[1] ←", value: "1" }] },
          ],
        },
        {
          title: "k = 2: first split 0 | 1",
          body:
            "Two pairs now. First split: `left = 0`, `right = 2 - 1 - 0 = 1`. Compute `dp[0] · dp[1] = 1 · 1 = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 0, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "active", 2: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "dp[0] · dp[1]", left: "1", op: "×", right: "1", result: "1" },
          ],
        },
        {
          title: "k = 2: second split 1 | 0 → dp[2] = 2",
          body:
            "The mirror split: `left = 1`, `right = 0`, so `dp[1] · dp[0] = 1 · 1 = 1`. Now add both terms: `1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 0, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "compare" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "dp[1] · dp[0]", left: "1", op: "×", right: "1", result: "1" },
            { kind: "calc", label: "sum of both terms", left: "1", op: "+", right: "1", result: "2", verdict: "match" },
            { kind: "vars", items: [{ name: "dp[2] ←", value: "2" }] },
          ],
        },
        {
          title: "k = 3: split 0 | 2",
          body:
            "Three pairs: `left = 0`, `right = 3 - 1 - 0 = 2`. Compute `dp[0] · dp[2] = 1 · 2 = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 2: "active", 3: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "dp[0] · dp[2]", left: "1", op: "×", right: "2", result: "2" },
          ],
        },
        {
          title: "k = 3: remaining splits → dp[3] = 5",
          body:
            "Second split: `left = 1`, `right = 1` → `1 · 1 = 1`. Third: `left = 2`, `right = 0` → `2 · 1 = 2`.\n\nAdd everything: `2 + 1 + 2 = 5`, so `dp[3] = 5` - the 5 crossing-free pairings of 6 people.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 3: "compare" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "dp[1] · dp[1]", left: "1", op: "×", right: "1", result: "1" },
            { kind: "calc", label: "dp[2] · dp[0]", left: "2", op: "×", right: "1", result: "2" },
            { kind: "calc", label: "sum of all terms", left: "2 + 1", op: "+", right: "2", result: "5", verdict: "match" },
          ],
        },
        {
          title: "Return 5",
          body:
            "`dp[3] = 5` is the answer for 6 people. Each `dp[k]` is built from already-computed smaller values, so the table fills bottom-up in O(n²) time.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 5],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "dp[3] for numPeople = 6 · O(n²) time" },
          ],
        },
      ],
    },
    {
      id: "closed-form",
      name: "Closed-form Catalan",
      tagline: "C(n) = binom(2n, n) / (n + 1), with divisions done as Fermat inverses.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "n = numPeople // 2",
        "comb = 1",
        "for i in 1..n:",
        "    comb = comb * (n + i) % MOD",
        "    comb = comb * pow(i, MOD - 2, MOD) % MOD",
        "return comb * pow(n + 1, MOD - 2, MOD) % MOD",
      ],
      code: `def number_of_ways(num_people):
    MOD = 10**9 + 7
    n = num_people // 2
    comb = 1
    for i in range(1, n + 1):
        comb = comb * (n + i) % MOD
        comb = comb * pow(i, MOD - 2, MOD) % MOD
    return comb * pow(n + 1, MOD - 2, MOD) % MOD`,
      steps: [
        {
          title: "Catalan's closed form",
          body:
            "The count is the n-th Catalan number with `n = numPeople / 2`: `C(n) = binom(2n, n) / (n + 1)`. For 6 people, `n = 3`: `binom(6,3) = 20` and `20 / 4 = 5`.\n\n`binom(2n, n)` is built as the product `(n+1)(n+2)...(2n) / n!`, and since division modulo a prime is multiplication by the inverse (`pow(x, MOD-2, MOD)`), everything stays exact mod 10⁹ + 7.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "numPeople", value: "6" },
                { name: "n", value: "3" },
                { name: "comb", value: "1" },
                { name: "MOD", value: "10⁹ + 7" },
              ],
            },
          ],
        },
        {
          title: "i = 1: multiply by 4",
          body: "`comb = comb · (n + i) = 1 · (3 + 1) = 4`. This is the start of the numerator `4 · 5 · 6`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [{ kind: "calc", label: "comb · (n + i)", left: "1", op: "×", right: "4", result: "4" }],
        },
        {
          title: "i = 1: divide by 1",
          body:
            "`comb = comb · inv(1) = 4 · 1 = 4`. Dividing by `i` cancels the `i!` factor as we go, so after the loop `comb = binom(2n, n)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "comb · inv(i)", left: "4", op: "× inv", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "comb", value: "4" }] },
          ],
        },
        {
          title: "i = 2: multiply by 5",
          body: "`comb = 4 · (3 + 2) = 4 · 5 = 20`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [{ kind: "calc", label: "comb · (n + i)", left: "4", op: "×", right: "5", result: "20" }],
        },
        {
          title: "i = 2: divide by 2",
          body:
            "`comb = 20 · inv(2) = 10` (mod 10⁹ + 7, `inv(2) = 500000004`, and `20 · 500000004 ≡ 10`). Whenever the division is exact this is just `20 / 2 = 10`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "comb · inv(i)", left: "20", op: "× inv", right: "2", result: "10" },
            { kind: "vars", items: [{ name: "comb", value: "10" }] },
          ],
        },
        {
          title: "i = 3: multiply by 6",
          body: "`comb = 10 · (3 + 3) = 10 · 6 = 60` - the numerator is now `4 · 5 · 6 = 120` divided by 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [{ kind: "calc", label: "comb · (n + i)", left: "10", op: "×", right: "6", result: "60" }],
        },
        {
          title: "i = 3: divide by 3 → 20",
          body:
            "`comb = 60 · inv(3) = 20`. That is `binom(6, 3)` - the numerator of the Catalan formula, before the final division by `n + 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "comb · inv(i)", left: "60", op: "× inv", right: "3", result: "20" },
            { kind: "vars", items: [{ name: "comb", value: "20" }] },
          ],
        },
        {
          title: "Divide by n + 1 = 4 → 5",
          body:
            "The final Catalan division: `20 · inv(4) = 5`. For 4 people, `n = 2`: `binom(4,2) = 6` and `6 · inv(3) = 2`, matching the example.\n\nOne pass over `n` values, constant extra space - the optimal solution.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "comb · inv(n + 1)", left: "20", op: "× inv", right: "4", result: "5", verdict: "match", verdictText: "6 people → 5 ways" },
            { kind: "answer", label: "return", value: "5", sub: "numPeople = 6 · O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
