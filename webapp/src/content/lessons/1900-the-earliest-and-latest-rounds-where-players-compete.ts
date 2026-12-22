import type { Lesson } from "../../lib/types";

export const earliestAndLatestRounds: Lesson = {
  question: 1900,
  statement:
    "There are `n` players in a row, numbered `1` to `n`. Each round pairs the first player with the last, the second with the second-to-last, and so on; with an odd count the middle player advances for free. The two strongest players, `firstPlayer` and `secondPlayer`, always win their matches, while every other match can go either way. Return `[earliest, latest]` - the first and last round in which the two strongest players could meet.",
  example: {
    input: "n = 11, firstPlayer = 2, secondPlayer = 4",
    output: "[3, 4]",
    explanation:
      "They can meet in round 3 (e.g. [2,3,4,5,6,11] → [2,3,4]) or as late as round 4 (e.g. [1,2,3,4,5,6] → [1,2,4] → [2,4]).",
  },
  tags: ["Dynamic Programming", "Memoization", "Combinatorics"],
  approaches: [
    /* ------------------------------------------------------------------ */
    /* 1. Brute force                                                      */
    /* ------------------------------------------------------------------ */
    {
      id: "brute-force",
      name: "Brute force tournament",
      tagline: "Play out every possible tournament and keep the first and last round where the stars meet.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "dfs(players):",
        "    t = len(players)",
        "    p, q = positions of first and second",
        "    if p + q == t - 1: return (1, 1)     # paired",
        "    lo, hi = infinity, 0",
        "    pairs = (front, back) from both ends; middle = leftover",
        "    for mask in all 2^pairs winner choices:",
        "        winners = middle + one player per pair",
        "        if a star lost: skip",
        "        a, b = dfs(sorted(winners))",
        "        lo, hi = min(lo, a+1), max(hi, b+1)",
        "    return (lo, hi)",
        "return dfs(1..n)",
      ],
      code: `def earliest_and_latest(n, first, second):
    def dfs(players):
        t = len(players)
        p, q = players.index(first), players.index(second)
        if p + q == t - 1:
            return (1, 1)                  # the stars are paired
        lo, hi = float("inf"), 0
        pairs = [(players[k], players[t - 1 - k]) for k in range(t // 2)]
        middle = [players[t // 2]] if t % 2 else []
        for mask in range(1 << len(pairs)):
            winners = middle + [pair[(mask >> k) & 1]
                                for k, pair in enumerate(pairs)]
            if first not in winners or second not in winners:
                continue                  # the stars never lose
            a, b = dfs(sorted(winners))
            lo, hi = min(lo, a + 1), max(hi, b + 1)
        return (lo, hi)

    return list(dfs(list(range(1, n + 1))))`,
      steps: [
        {
          title: "Round 1: eleven players in a row",
          body:
            "The row starts as `1, 2, ..., 11`. The two stars are `first = 2` and `second = 4`; everyone else is an ordinary player whose matches may go either way.\n\n`dfs` receives the whole lineup and measures it first: `t = 11` players are still alive.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "players",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 1: "active", 3: "active" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "11" },
                { name: "first", value: "2" },
                { name: "second", value: "4" },
                { name: "t", value: "11" },
              ],
            },
          ],
        },
        {
          title: "Fold the row: five pairs and a bye",
          body:
            "Each round pairs the front with the back: `1-11`, `2-10`, `3-9`, `4-8`, `5-7`. Player `6` is the middle of an odd row, so it advances without playing.\n\nEvery pair is a fork in the story - except the two pairs that contain a star.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "players",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 5: "visited" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 3, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 10, tone: "muted" },
                { from: 1, to: 9, tone: "accent" },
                { from: 2, to: 8, tone: "muted" },
                { from: 3, to: 7, tone: "accent" },
                { from: 4, to: 6, tone: "muted" },
              ],
              caption: "player 6 advances for free",
            },
          ],
        },
        {
          title: "Are the stars paired? 1 + 3 ≠ 10",
          body:
            "The stars meet exactly when their positions mirror each other: `p + q == t - 1` on 0-based positions. Here `p = 1` and `q = 3`, so `p + q = 4`, far from `t - 1 = 10`.\n\nNo meeting this round - the tournament must continue.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "players",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              pointers: [
                { name: "p", index: 1 },
                { name: "q", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "mirror check",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < 10 = t − 1 → not paired",
            },
          ],
        },
        {
          title: "Masks: 32 futures, 8 legal",
          body:
            "The code enumerates every mask of pair winners: `2⁵ = 32` combinations. A mask is skipped whenever `2` or `4` did not win - the stars never lose.\n\nOnly the three free pairs (`1-11`, `3-9`, `5-7`) really branch, so `2³ = 8` masks reach round 2.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "players",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 1: "active", 3: "active", 7: "out", 9: "out" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 3, tone: "mint" },
              ],
              connectors: [
                { from: 1, to: 9, label: "2 wins", tone: "mint" },
                { from: 3, to: 7, label: "4 wins", tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "masks", value: "2⁵ = 32" },
                { name: "kept", value: "2³ = 8", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Mask 0: every left player wins",
          body:
            "The first mask lets `1`, `3` and `5` win their pairs, so round 2 is `[1, 2, 3, 4, 5, 6]`.\n\nThe code recurses on this sorted lineup - a whole sub-tournament to explore.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "round 2 lineup",
              values: [1, 2, 3, 4, 5, 6],
              states: { 1: "active", 3: "active" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0" },
                { name: "winners", value: "1, 2, 3, 4, 5, 6" },
              ],
            },
          ],
        },
        {
          title: "Round 2 on [1..6]: winners 1, 2, 4",
          body:
            "Inside the recursive call the row is `[1, 2, 3, 4, 5, 6]`, so the pairs are `1-6`, `2-5`, `3-4`. The stars beat `5` and `3`; the free pair `1-6` picks `1` in this branch.\n\nSorted winners: `[1, 2, 4]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "round 2",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 2: "compare", 4: "compare", 5: "visited" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 3, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 5, tone: "muted" },
                { from: 1, to: 4, tone: "accent" },
                { from: 2, to: 3, tone: "accent" },
              ],
            },
          ],
        },
        {
          title: "Round 3: 4 beats 1 → [2, 4]",
          body:
            "`[1, 2, 4]` pairs `1` with `4`; `2` gets the bye. `4` wins, leaving `[2, 4]` - a row that contains only the two stars.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "round 3",
              values: [1, 2, 4],
              states: { 0: "compare", 1: "visited", 2: "active" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "4 wins", tone: "accent" }],
            },
            {
              kind: "vars",
              items: [{ name: "next round", value: "[2, 4]" }],
            },
          ],
        },
        {
          title: "Round 4: paired → 4 rounds for this branch",
          body:
            "With `t = 2` the positions are `p = 0`, `q = 1`, and `0 + 1 = 1 = t - 1`: the stars are paired. Adding the `+1` from each level, this branch returns `(4, 4)`.\n\nThe other masks are still being explored; the global `hi` keeps the largest.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "round 4",
              values: [2, 4],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "first", index: 0 },
                { name: "second", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "mirror check",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "= t − 1 → paired!",
            },
            {
              kind: "vars",
              items: [{ name: "latest so far", value: "4", state: "active" }],
            },
          ],
        },
        {
          title: "Mask 1: the fastest future → round 3",
          body:
            "Mask `1` instead lets `11`, `3` and `5` win, giving `[2, 3, 4, 5, 6, 11]`. Round 2 pairs `2-11`, `3-6`, `4-5`; choosing `3` over `6` gives `[2, 3, 4]`.\n\nIn `[2, 3, 4]`, `2` is paired with `4` - they meet in **round 3**, the earliest possible.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "round 2",
              values: [2, 3, 4, 5, 6, 11],
              states: { 0: "active", 2: "active" },
              pointers: [
                { name: "first", index: 0 },
                { name: "second", index: 2, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 5, tone: "muted" },
                { from: 1, to: 4, tone: "muted" },
                { from: 2, to: 3, tone: "muted" },
              ],
            },
            {
              kind: "array",
              label: "round 3",
              values: [2, 3, 4],
              states: { 0: "found", 1: "visited", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "paired", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [{ name: "earliest", value: "3", state: "found" }],
            },
          ],
        },
        {
          title: "Return [3, 4]",
          body:
            "Taking `min` and `max` over every branch gives earliest `3` and latest `4`.\n\nThe search is correct but explodes: the tree doubles nearly every round.",
          pseudoLine: 13,
          codeLine: 19,
          note: {
            kind: "warn",
            title: "Exponential",
            text: "At n = 28 the first round alone has 2¹⁴ masks - enumerating every tournament is hopeless. The next approaches shrink the state instead.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[3, 4]",
              sub: "earliest 3 · latest 4",
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    /* 2. Frontier                                                         */
    /* ------------------------------------------------------------------ */
    {
      id: "round-frontier",
      name: "Round-by-round frontier",
      tagline: "Drop the identities: a state is only how many players sit left of the first star and right of the second.",
      time: "O(n⁴)",
      space: "O(n²)",
      pseudocode: [
        "t = n; states = {(first-1, n-second)}; round = 1",
        "while states is not empty:",
        "    nxt = {}",
        "    for (l, r) in states:",
        "        if l == r: record round as a meeting; continue",
        "        keep l <= r",
        "        nt, pairs = ceil(t/2), floor(t/2)",
        "        for i in 0..l:                  # left survivors",
        "            win, lose = i+1, l-i",
        "            for j in the valid range:   # right survivors",
        "                nxt.add((i, j))",
        "    states, t, round = nxt, nt, round+1",
        "return [earliest, latest]",
      ],
      code: `def earliest_and_latest(n, first, second):
    t = n
    states = {(first - 1, n - second)}     # players left of first, right of second
    round_no, earliest, latest = 1, None, None
    while states:
        nxt = set()
        nt, pairs = (t + 1) // 2, t // 2
        for l, r in states:
            if l == r:                     # they are paired this round
                earliest = earliest or round_no
                latest = round_no
                continue
            l, r = min(l, r), max(l, r)
            for i in range(l + 1):
                win, lose = i + 1, l - i
                for j in range(max(lose, r - pairs + lose),
                               min(r - win, nt - win - 1) + 1):
                    nxt.add((i, j))
        states, t, round_no = nxt, nt, round_no + 1
    return [earliest, latest]`,
      steps: [
        {
          title: "Only two counts matter",
          body:
            "Instead of storing full lineups, store `(l, r)`: how many players stand left of the first star and right of the second.\n\nAt the start `l = first - 1 = 1` and `r = n - second = 7`. Everyone else is between them - identity does not matter, only the counts.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "players",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 1: "active", 3: "active" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: "11" },
                { name: "l", value: "1" },
                { name: "r", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Round 1: five pairs and a bye",
          body:
            "With `t = 11` there are `pairs = 5` matches and `nt = ceil(11/2) = 6` survivors. The frontier expands each state into the states of the next round.\n\n`i` is the number of the `l` left-wing players who win (the first star always wins too), so `i` runs from `0` to `l = 1`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "players",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 5: "visited" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 3, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 10, tone: "muted" },
                { from: 1, to: 9, tone: "accent" },
                { from: 2, to: 8, tone: "muted" },
                { from: 3, to: 7, tone: "accent" },
                { from: 4, to: 6, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: "11" },
                { name: "pairs", value: "5" },
                { name: "nt", value: "6" },
              ],
            },
          ],
        },
        {
          title: "i = 0: the left player loses → j = 3..4",
          body:
            "`i = 0` means the only left-wing player loses: `win = 1`, `lose = 1`. The surviving right-wing count `j` is squeezed between two bounds.\n\nLower: at least the `lose = 1` winners who beat left-wing players stay on the right, and the middle region can eliminate at most `pairs - lose = 4` right-wing players → `max(1, 7-5+1) = 3`. Upper: the `win = 1` left-group survivors each eliminate one right-wing player, and only `nt - win - 1 = 4` slots remain right of the second star → `min(6, 4) = 4`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "win", value: "1" },
                { name: "lose", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "lower bound of j",
              left: "7 − 5",
              op: "+",
              right: "1",
              result: "3",
              verdictText: "max(1, 3) = 3",
            },
            {
              kind: "calc",
              label: "upper bound of j",
              left: "6 − 1",
              op: "−",
              right: "1",
              result: "4",
              verdictText: "min(6, 4) = 4",
            },
          ],
        },
        {
          title: "i = 1: the left player wins → j = 2..3",
          body:
            "Now the left-wing player wins: `win = 2`, `lose = 0`.\n\nThe bounds move with them: `max(0, 7-5) = 2` and `min(5, 6-2-1) = 3`. So round 1 can produce four count-states: `(0,3)`, `(0,4)`, `(1,2)`, `(1,3)`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "win", value: "2" },
                { name: "lose", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "lower bound of j",
              left: "7 − 5",
              op: "+",
              right: "0",
              result: "2",
              verdictText: "max(0, 2) = 2",
            },
            {
              kind: "calc",
              label: "upper bound of j",
              left: "6 − 2",
              op: "−",
              right: "1",
              result: "3",
              verdictText: "min(5, 3) = 3",
            },
          ],
        },
        {
          title: "Round 1 frontier: four states",
          body:
            "All eight legal lineups from the brute force collapse into just these four count-pairs. That compression is the whole point: later rounds only ever see `(l, r)`.\n\n`earliest` and `latest` are still empty - no state has `l == r` yet.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "states entering round 2",
              entries: [
                { key: "(0, 3)", value: "t = 6", state: "new" },
                { key: "(0, 4)", value: "t = 6", state: "new" },
                { key: "(1, 2)", value: "t = 6", state: "new" },
                { key: "(1, 3)", value: "t = 6", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "earliest", value: "none" },
                { name: "latest", value: "none" },
              ],
            },
          ],
        },
        {
          title: "Round 2: expand (0, 3)",
          body:
            "Take `(0, 3)` at `t = 6`: `i` can only be `0`, so `win = 1`, `lose = 0`.\n\nBounds: `max(0, 3-3+0) = 0` and `min(3-1, 3-1-1) = 1` → next states `(0,0)` and `(0,1)`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "a lineup with l = 0, r = 3",
              values: [2, 3, 4, 5, 6, 11],
              states: { 0: "active", 2: "active" },
              pointers: [
                { name: "first", index: 0 },
                { name: "second", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "lower bound of j",
              left: "3 − 3",
              op: "+",
              right: "0",
              result: "0",
              verdictText: "max(0, 0) = 0",
            },
            {
              kind: "calc",
              label: "upper bound of j",
              left: "3 − 1",
              op: "−",
              right: "1",
              result: "1",
              verdictText: "min(2, 1) = 1",
            },
          ],
        },
        {
          title: "Round 2 frontier: (0,0) and (0,1)",
          body:
            "Expanding all four states at `t = 6` yields only two normalized pairs: `(0,0)` and `(0,1)`.\n\nThe state `(0,0)` means the stars are now equidistant from the ends - they are paired in round 3.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "states entering round 3",
              entries: [
                { key: "(0, 0)", value: "meeting", state: "found" },
                { key: "(0, 1)", value: "t = 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Round 3: (0, 0) meets → earliest 3",
          body:
            "A state with `l == r` means the stars mirror each other, so they are paired this round. The first time that happens is the earliest meeting: round `3`.\n\nThe other state keeps playing, which is what will give the latest round.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "round 3 lineup",
              values: [2, 3, 4],
              states: { 0: "found", 1: "visited", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "paired", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "round", value: "3" },
                { name: "earliest", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Round 3: (0, 1) survives",
          body:
            "From `(0, 1)` at `t = 3`: `i = 0`, `win = 1`, `lose = 0`, so `j` is pinned to `max(0, 1-1+0) = 0` and `min(0, 2-1-1) = 0`.\n\nThe only next state is `(0,0)` with `t = 2` - round 4.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              label: "lower bound of j",
              left: "1 − 1",
              op: "+",
              right: "0",
              result: "0",
            },
            {
              kind: "calc",
              label: "upper bound of j",
              left: "2 − 1",
              op: "−",
              right: "1",
              result: "0",
            },
            {
              kind: "hash",
              label: "states entering round 4",
              entries: [{ key: "(0, 0)", value: "t = 2", state: "new" }],
            },
          ],
        },
        {
          title: "Round 4: meeting again → latest 4",
          body:
            "With two players left, `(0,0)` is again a meeting - so round `4` is reachable too. No further states remain, the loop ends.\n\nPer round there are only `O(t²)` count-states, and the rounds halve `t`: the whole search is `O(n⁴)`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "round 4 lineup",
              values: [2, 4],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "earliest", value: "3" },
                { name: "latest", value: "4", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 4]",
              sub: "O(n⁴) time · O(n²) space",
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    /* 3. Memoized search                                                  */
    /* ------------------------------------------------------------------ */
    {
      id: "memoized-search",
      name: "Memoized search",
      tagline: "Same state (t, l, r), but remember every answer - each state is solved once and reused.",
      time: "O(n⁴)",
      space: "O(n²)",
      pseudocode: [
        "dfs(t, l, r):",
        "    if l > r: swap                     # mirror",
        "    if (t, l, r) in memo: return it",
        "    if l == r: return (1, 1)            # paired",
        "    lo, hi = infinity, 0",
        "    nt, pairs = ceil(t/2), floor(t/2)",
        "    for i in 0..l:",
        "        win, lose = i+1, l-i",
        "        for j in lower .. upper:",
        "            a, b = dfs(nt, i, j)",
        "            lo, hi = min(lo, a+1), max(hi, b+1)",
        "    memo[(t, l, r)] = (lo, hi); return (lo, hi)",
        "return [earliest, latest]",
      ],
      code: `def earliest_and_latest(n, first, second):
    memo = {}

    def dfs(t, l, r):
        if l > r:
            l, r = r, l                    # mirror: keep l <= r
        if (t, l, r) in memo:
            return memo[(t, l, r)]
        if l == r:
            return (1, 1)                  # the two stars are paired
        lo, hi = float("inf"), 0
        nt, pairs = (t + 1) // 2, t // 2
        for i in range(l + 1):
            win, lose = i + 1, l - i
            for j in range(max(lose, r - pairs + lose),
                           min(r - win, nt - win - 1) + 1):
                a, b = dfs(nt, i, j)
                lo, hi = min(lo, a + 1), max(hi, b + 1)
        memo[(t, l, r)] = (lo, hi)
        return (lo, hi)

    return list(dfs(n, first - 1, n - second))`,
      steps: [
        {
          title: "Call dfs(11, 1, 7)",
          body:
            "The recursive version asks the same question for one state: given `t` players, `l` to the left of the first star and `r` to the right of the second, in how many rounds (at the earliest and at the latest) do they meet?\n\nEntry checks: `1 <= 7` (no mirror needed), the memo is empty, and `l != r`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "players",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 1: "active", 3: "active" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(11, 1, 7)", args: "l ≤ r ok · not memoized · l ≠ r", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "i = 0: j is 3 or 4",
          body:
            "Loop over `i`, the number of left-wing winners. For `i = 0`: `win = 1`, `lose = 1`.\n\nThe `j` bounds are pure arithmetic: lower `7-5+1 = 3` (at least the beaten left-wing slots, plus what the middle cannot remove), upper `6-1-1 = 4` (the second star and the `win` eliminated opponents).",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "win", value: "1" },
                { name: "lose", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "lower bound of j",
              left: "7 − 5",
              op: "+",
              right: "1",
              result: "3",
              verdictText: "max(1, 3) = 3",
            },
            {
              kind: "calc",
              label: "upper bound of j",
              left: "6 − 1",
              op: "−",
              right: "1",
              result: "4",
              verdictText: "min(6, 4) = 4",
            },
          ],
        },
        {
          title: "i = 1: j is 2 or 3",
          body:
            "For `i = 1` the left-wing player wins: `win = 2`, `lose = 0`.\n\nBounds: `max(0, 7-5+0) = 2` and `min(7-2, 6-2-1) = 3`. So the four children of the root are `(6,0,3)`, `(6,0,4)`, `(6,1,2)`, `(6,1,3)`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "win", value: "2" },
                { name: "lose", value: "0" },
              ],
            },
            {
              kind: "calc",
              label: "lower bound of j",
              left: "7 − 5",
              op: "+",
              right: "0",
              result: "2",
              verdictText: "max(0, 2) = 2",
            },
            {
              kind: "calc",
              label: "upper bound of j",
              left: "6 − 2",
              op: "−",
              right: "1",
              result: "3",
              verdictText: "min(5, 3) = 3",
            },
          ],
        },
        {
          title: "First child: dfs(6, 0, 3)",
          body:
            "The loop starts with the smallest `j`: `dfs(6, 0, 3)`. A lineup that realizes it is `[2, 3, 4, 5, 6, 11]` - nothing left of `2`, three players right of `4`.\n\nThe root frame pauses while the child runs.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "a lineup with l = 0, r = 3",
              values: [2, 3, 4, 5, 6, 11],
              states: { 0: "active", 2: "active" },
              pointers: [
                { name: "first", index: 0 },
                { name: "second", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6, 0, 3)", args: "l = 0, r = 3", state: "active" },
                { name: "dfs(11, 1, 7)", args: "waiting on i = 0, j = 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside (6, 0, 3): j is 0 or 1",
          body:
            "`l = 0`, so the only choice is `i = 0`: `win = 1`, `lose = 0`.\n\nBounds: `max(0, 3-3+0) = 0` and `min(3-1, 3-1-1) = 1` - two more children, `(3,0,0)` and `(3,0,1)`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6, 0, 3)", args: "i = 0 only", state: "active" },
                { name: "dfs(11, 1, 7)", args: "", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "lower bound of j",
              left: "3 − 3",
              op: "+",
              right: "0",
              result: "0",
            },
            {
              kind: "calc",
              label: "upper bound of j",
              left: "3 − 1",
              op: "−",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "dfs(3, 0, 0): l == r → (1, 1)",
          body:
            "The first child is `(3, 0, 0)`: three players, and the stars are equidistant from the ends. Equidistant means paired - look at `[2, 3, 4]`, where `2` faces `4` and `3` sits out.\n\nThe base case returns `(1, 1)`: they meet in 1 more round.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "a lineup with l = 0, r = 0",
              values: [2, 3, 4],
              states: { 0: "found", 1: "visited", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "paired", tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 0, 0)", args: "l == r → return (1, 1)", state: "returning" },
                { name: "dfs(6, 0, 3)", args: "waiting on j = 0", state: "waiting" },
                { name: "dfs(11, 1, 7)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Next child (3, 0, 1) → (2, 2)",
          body:
            "Back in `(6, 0, 3)`, the next `j` is `1`: `dfs(3, 0, 1)`. This one expands to `(2, 0, 0)`, which is the base case `(1, 1)`.\n\nEach level adds its own `+1`: `1 + 1 = 2`, so `(3, 0, 1)` returns `(2, 2)` - and is stored in the memo.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "a lineup with l = 1, r = 0",
              values: [1, 2, 4],
              states: { 0: "compare", 1: "active", 2: "active" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, tone: "muted" }],
              caption: "l = 1, r = 0 gets mirrored to (0, 1)",
            },
            {
              kind: "calc",
              label: "one more round",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(3, 0, 1)", value: "(2, 2)", state: "new" }],
            },
          ],
        },
        {
          title: "Unwind: (6, 0, 3) = (2, 3)",
          body:
            "Children of `(6, 0, 3)` returned `(1, 1)` (via `j = 0`) and `(2, 2)` (via `j = 1`). Adding the current level: `(2, 2)` and `(3, 3)`.\n\nCombine with `min`/`max`: `lo = 2`, `hi = 3`. The result is memoized, so this whole subtree is now free to reuse.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6, 0, 3)", args: "returns (2, 3)", state: "returning" },
                { name: "dfs(11, 1, 7)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3, 0, 1)", value: "(2, 2)" },
                { key: "(6, 0, 3)", value: "(2, 3)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sibling (6, 0, 4): memo hit",
          body:
            "The next root child is `(6, 0, 4)`. Its `j` bound is only `1`, so it asks for `(3, 0, 1)` - which was already solved.\n\nInstead of re-expanding, the memo returns `(2, 2)` instantly: `(6, 0, 4) = (3, 3)`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6, 0, 4)", args: "needs (3, 0, 1)", state: "active" },
                { name: "dfs(11, 1, 7)", args: "", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3, 0, 1)", value: "(2, 2)", state: "found" },
                { key: "(6, 0, 3)", value: "(2, 3)", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "hit", value: "(3, 0, 1) → (2, 2)", state: "found" },
                { name: "(6, 0, 4)", value: "(3, 3)" },
              ],
            },
          ],
        },
        {
          title: "Branch (6, 1, 2): mirror → memo hit",
          body:
            "For `i = 1, j = 0` the child is `(3, 1, 0)`. The first line mirrors it to `(3, 0, 1)` - the same state as before, so it is another memo hit.\n\nMirroring is why the state only needs `l <= r`: the row looks identical from the other end.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "the mirrored row",
              values: [1, 2, 4],
              states: { 0: "muted", 1: "active", 2: "active" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 1, 0)", args: "mirror → (3, 0, 1)", state: "returning" },
                { name: "dfs(6, 1, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(11, 1, 7)", args: "", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(3, 0, 1)", value: "(2, 2)", state: "found" }],
            },
          ],
        },
        {
          title: "Root combines → [3, 4]",
          body:
            "The root's children give `(2, 3)`, `(3, 3)`, `(3, 3)`, `(3, 3)`. Adding one round: `(3, 4)` for the first and `(4, 4)` for the rest.\n\n`lo = 3`, `hi = 4` - the same answer as both earlier approaches, but every state was solved at most once.",
          pseudoLine: 13,
          codeLine: 22,
          note: {
            kind: "tip",
            title: "Why O(n⁴)",
            text: "There are O(t²) states per round and each expands O(t²) children; the rounds halve t, so the total is O(n⁴) time and O(n²) memo space.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(11, 1, 7)", args: "returns (3, 4)", state: "returning" }],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3", state: "found" },
                { name: "hi", value: "4", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 4]",
              sub: "earliest 3 · latest 4",
            },
          ],
        },
      ],
    },
  ],
};
