import type { Lesson } from "../../lib/types";

export const countUnhappyFriends: Lesson = {
  question: 1583,
  statement:
    "You are given `n` friends. `preferences[i]` lists every friend in the order friend `i` likes them (most preferred first), and `pairs` pairs everybody up. A friend `x` paired with `y` is unhappy if there is a friend `u` such that `x` prefers `u` over `y` and `u` prefers `x` over `u`'s own partner. Return the number of unhappy friends.",
  example: {
    input: "n = 4, preferences = [[1,2,3],[3,2,0],[3,1,0],[1,2,0]], pairs = [[0,1],[2,3]]",
    output: "2",
    explanation: "Friends 1 and 3 are unhappy, but friends 0 and 2 are happy.",
  },
  tags: ["Array", "Simulation"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every friend u against every x and re-search the preference lists each time.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "partner[x] = the friend x is paired with",
        "for every ordered pair (x, u) with u != x:",
        "    rx = position of u in preferences[x]",
        "    rp = position of partner[x] in preferences[x]",
        "    if rx < rp (x prefers u over its partner):",
        "        check u's side: position of x < position of partner[u]",
        "        if yes: mark x unhappy and stop checking x",
        "return number of unhappy friends",
      ],
      code: `def unhappy_friends(n, preferences, pairs):
    partner = [0] * n
    for a, b in pairs:
        partner[a], partner[b] = b, a
    unhappy = [False] * n
    for x in range(n):
        for u in range(n):
            if u == x:
                continue
            if (preferences[x].index(u) < preferences[x].index(partner[x])
                    and preferences[u].index(x) < preferences[u].index(partner[u])):
                unhappy[x] = True
                break
    return sum(unhappy)`,
      steps: [
        {
          title: "Pair everyone up",
          body:
            "The `pairs` list is the only place the partner relationship lives, so first invert it into `partner`: `partner[0] = 1`, `partner[1] = 0`, `partner[2] = 3`, `partner[3] = 2`.\n\nFrom now on “x's partner” is a single lookup.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "partner",
              values: [1, 0, 3, 2],
              caption: "partner[x] sits at index x",
            },
          ],
        },
        {
          title: "Friend 0, u = 2: 1 < 0 is false",
          body:
            "For `x = 0` the partner is 1. Try `u = 2`: in `preferences[0] = [1, 2, 3]`, 2 sits at position 1 while the partner sits at position 0. `1 < 0` is false - friend 0 does not prefer 2 over 1 - so u's side is never checked.\n\nThe same happens for u = 1 and u = 3, so friend 0 stays happy.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "preferences[0]",
              values: [1, 2, 3],
              states: { 0: "active", 1: "compare" },
              caption: "position in the list = rank (0 is most liked)",
            },
            {
              kind: "calc",
              label: "x = 0 prefers u = 2 over its partner 1?",
              left: "1",
              op: "<",
              right: "0",
              result: "False",
            },
          ],
        },
        {
          title: "Friend 1, u = 3: 0 < 2 is true",
          body:
            "`x = 1` is paired with 0. u = 2 is tried first: `preferences[1]` puts 2 at position 1, before the partner at position 2 - but `preferences[2] = [3, 1, 0]` puts 1 after 3, so 2 does not prefer 1 back and that pair dies.\n\nNext u = 3: in `preferences[1] = [3, 2, 0]`, 3 sits at position 0 and the partner at position 2: `0 < 2` → 1 prefers 3 over 0. First half passed - now the second: does 3 prefer 1 over 3's partner?",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "preferences[1]",
              values: [3, 2, 0],
              states: { 0: "active", 2: "compare" },
            },
            {
              kind: "calc",
              label: "x = 1 prefers u = 3 over its partner 0?",
              left: "0",
              op: "<",
              right: "2",
              result: "True",
            },
          ],
        },
        {
          title: "u = 3's side: 0 < 1 is true",
          body:
            "`preferences[3] = [1, 2, 0]` with partner 2: friend 1 sits at position 0, the partner at position 1. `0 < 1` → 3 also prefers 1.\n\nBoth directions agree, so friend 1 is unhappy and the inner loop breaks.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "preferences[3]",
              values: [1, 2, 0],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "calc",
              label: "u = 3 prefers x = 1 over its partner 2?",
              left: "0",
              op: "<",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "mutual → 1 is unhappy",
            },
          ],
        },
        {
          title: "Friend 2: partner 3 is already first",
          body:
            "`preferences[2] = [3, 1, 0]` - the partner 3 is at position 0, so no `u` can beat it: every comparison is `something < 0`, always false. Friend 2 is happy.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "preferences[2]",
              values: [3, 1, 0],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "x = 2 prefers u = 1 over its partner 3?",
              left: "1",
              op: "<",
              right: "0",
              result: "False",
            },
          ],
        },
        {
          title: "Friend 3, u = 1: mutual again",
          body:
            "`preferences[3] = [1, 2, 0]`: 1 at position 0 beats partner 2 at position 1. And `preferences[1] = [3, 2, 0]`: 3 at position 0 beats partner 0 at position 2.\n\nBoth halves true → friend 3 is unhappy too.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "preferences[3]",
              values: [1, 2, 0],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "array",
              label: "preferences[1]",
              values: [3, 2, 0],
              states: { 0: "active", 2: "compare" },
            },
            {
              kind: "calc",
              label: "both sides?",
              left: "0 < 1",
              op: "and",
              right: "0 < 2",
              result: "True",
              verdict: "match",
              verdictText: "mutual → 3 is unhappy",
            },
          ],
        },
        {
          title: "Sum the marks → 2",
          body:
            "`unhappy = [False, True, False, True]`, so `sum(unhappy) = 2`.\n\nCost: for each of the n² ordered pairs we call `.index` twice - each O(n) - so O(n³) in the worst case.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "unhappy",
              values: ["False", "True", "False", "True"],
              states: { 1: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "friends 1 and 3" },
          ],
        },
      ],
    },
    {
      id: "preferred-sets",
      name: "Preferred sets",
      tagline: "Materialize only the friends each x likes more than its partner, then look for a mutual pair.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "partner[x] = the friend x is paired with",
        "for each x: preferred[x] = friends x likes more than partner[x]",
        "count = 0",
        "for each friend x:",
        "    if some u in preferred[x] also has x in preferred[u]:",
        "        count += 1",
        "return count",
      ],
      code: `def unhappy_friends(n, preferences, pairs):
    partner = [0] * n
    for a, b in pairs:
        partner[a], partner[b] = b, a
    preferred = []
    for x in range(n):
        cut = preferences[x].index(partner[x])
        preferred.append(set(preferences[x][:cut]))
    count = sum(1 for x in range(n)
                if any(x in preferred[u] for u in preferred[x]))
    return count`,
      steps: [
        {
          title: "Cut each list at the partner",
          body:
            "Everything after the partner can never make x unhappy - x only compares against friends it likes more. So for each x, find the partner's position and keep only the friends before it, as a set.\n\nExample: `preferences[3] = [1, 2, 0]` with partner 2 → keep `[1]` → `preferred[3] = {1}`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "preferences[3]",
              values: [1, 2, 0],
              states: { 0: "active", 1: "out", 2: "out" },
              caption: "partner 2 and everything after it are dropped",
            },
            {
              kind: "hash",
              label: "preferred",
              entries: [{ key: "preferred[3]", value: "{1}", state: "new" }],
            },
          ],
        },
        {
          title: "All four sets",
          body:
            "`preferred[0] = {}` (partner 1 is first), `preferred[1] = {3, 2}`, `preferred[2] = {}` (partner 3 is first), `preferred[3] = {1}`.\n\nEach set holds exactly the rivals that could make its owner unhappy - nothing else is ever needed.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "preferred",
              entries: [
                { key: "preferred[0]", value: "{ }" },
                { key: "preferred[1]", value: "{3, 2}" },
                { key: "preferred[2]", value: "{ }" },
                { key: "preferred[3]", value: "{1}" },
              ],
            },
          ],
        },
        {
          title: "Friend 0: { } → happy",
          body:
            "An empty set means nobody is preferred over the partner, so no `u` can ever be found. Friend 0 is happy.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "preferred",
              entries: [{ key: "preferred[0]", value: "{ }", state: "muted" }],
            },
            { kind: "vars", items: [{ name: "overlap?", value: "none - empty set" }] },
          ],
        },
        {
          title: "Friend 1: check u = 3 → hit",
          body:
            "For each `u` in `preferred[1] = {3, 2}`, ask whether 1 is in `preferred[u]`. `1 ∈ preferred[3] = {1}` → yes! The `any` stops right there and friend 1 is unhappy - 2 never needs checking.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "preferred",
              entries: [
                { key: "preferred[1]", value: "{3, 2}", state: "active" },
                { key: "preferred[3]", value: "{1}", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "is 1 in preferred[3]?",
              left: "1",
              op: "∈",
              right: "{1}",
              result: "True",
              verdict: "match",
              verdictText: "friend 1 is unhappy",
            },
          ],
        },
        {
          title: "Friend 2: { } → happy",
          body:
            "Empty set again - friend 2 is paired with 3, its top choice.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "preferred",
              entries: [{ key: "preferred[2]", value: "{ }", state: "muted" }],
            },
          ],
        },
        {
          title: "Friend 3: check u = 1 → hit",
          body:
            "`preferred[3] = {1}` and `3 ∈ preferred[1] = {3, 2}` → mutual, so friend 3 is unhappy as well.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "preferred",
              entries: [
                { key: "preferred[3]", value: "{1}", state: "active" },
                { key: "preferred[1]", value: "{3, 2}", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "is 3 in preferred[1]?",
              left: "3",
              op: "∈",
              right: "{3, 2}",
              result: "True",
              verdict: "match",
              verdictText: "friend 3 is unhappy",
            },
          ],
        },
        {
          title: "Count → 2",
          body:
            "Two friends had at least one mutual rival → 2.\n\nBuilding the sets costs O(n²) in total and each intersection touches a preference at most once: **O(n²) time**, O(n²) space in the worst case.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "preferred",
              entries: [
                { key: "preferred[1]", value: "{3, 2}", state: "found" },
                { key: "preferred[3]", value: "{1}", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "rank-table",
      name: "Rank table",
      tagline: "Precompute every preference rank once, then each of the n² checks is two lookups.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "rank[i][j] = position of j in preferences[i]",
        "partner[x] = the friend x is paired with",
        "count = 0",
        "for each friend x:",
        "    for each candidate u (skip x and partner[x]):",
        "        if x likes u more than partner[x]",
        "           and u likes x more than partner[u]:",
        "            count += 1 and stop checking x",
        "return count",
      ],
      code: `def unhappy_friends(n, preferences, pairs):
    rank = [[0] * n for _ in range(n)]
    for i in range(n):
        for r, friend in enumerate(preferences[i]):
            rank[i][friend] = r
    partner = [0] * n
    for a, b in pairs:
        partner[a], partner[b] = b, a
    count = 0
    for x in range(n):
        for u in range(n):
            if u in (x, partner[x]):
                continue
            if rank[x][u] < rank[x][partner[x]] and rank[u][x] < rank[u][partner[u]]:
                count += 1
                break
    return count`,
      steps: [
        {
          title: "Build the rank table",
          body:
            "`.index` is slow because it walks a list. Precompute it once: `rank[i][j]` = position of j in i's preference list. The dash marks i itself, which never appears in its own list.\n\nNow every preference question is a single table lookup.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "rank",
              rows: [
                ["-", 0, 1, 2],
                [2, "-", 1, 0],
                [2, 1, "-", 0],
                [2, 0, 1, "-"],
              ],
              caption: "rank[i][j]: smaller = more liked",
            },
          ],
        },
        {
          title: "Pair everyone up",
          body: "Same partner array as before: `partner = [1, 0, 3, 2]`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "partner",
              values: [1, 0, 3, 2],
              caption: "partner[x] sits at index x",
            },
          ],
        },
        {
          title: "x = 0, u = 2: 1 < 0? No",
          body:
            "`rank[0][2] = 1` (2 is second choice) vs `rank[0][1] = 0` (partner 1 is first). `1 < 0` is false → skip. The same happens for u = 1 and u = 3, so friend 0 is happy.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "rank",
              rows: [
                ["-", 0, 1, 2],
                [2, "-", 1, 0],
                [2, 1, "-", 0],
                [2, 0, 1, "-"],
              ],
              states: { "0,2": "active", "0,1": "compare" },
            },
            { kind: "calc", left: "1", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "x = 1, u = 3: 0 < 2? Yes",
          body:
            "`rank[1][3] = 0` and `rank[1][0] = 2` → 1 likes 3 more than its partner 0. The first half passed, so now check 3's side.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "rank",
              rows: [
                ["-", 0, 1, 2],
                [2, "-", 1, 0],
                [2, 1, "-", 0],
                [2, 0, 1, "-"],
              ],
              states: { "1,3": "active", "1,0": "compare" },
            },
            { kind: "calc", left: "0", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "3's side: 0 < 1 → unhappy",
          body:
            "`rank[3][1] = 0` and `rank[3][2] = 1` → 3 also prefers 1 over its partner. Both halves are true → `count = 1`, and x = 1 stops.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "rank",
              rows: [
                ["-", 0, 1, 2],
                [2, "-", 1, 0],
                [2, 1, "-", 0],
                [2, 0, 1, "-"],
              ],
              states: { "3,1": "active", "3,2": "compare" },
            },
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "mutual → 1 is unhappy",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 2: partner is rank 0",
          body:
            "`rank[2][3] = 0` - the partner is 2's top choice, so `rank[2][u] < 0` can never be true for any u. Friend 2 is skipped entirely.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "rank",
              rows: [
                ["-", 0, 1, 2],
                [2, "-", 1, 0],
                [2, 1, "-", 0],
                [2, 0, 1, "-"],
              ],
              states: { "2,3": "active" },
            },
            { kind: "calc", left: "1", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "x = 3, u = 1: both sides again",
          body:
            "`rank[3][1] = 0 < rank[3][2] = 1` and `rank[1][3] = 0 < rank[1][0] = 2` → mutual → `count = 2`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "rank",
              rows: [
                ["-", 0, 1, 2],
                [2, "-", 1, 0],
                [2, 1, "-", 0],
                [2, 0, 1, "-"],
              ],
              states: { "3,1": "active", "1,3": "active" },
            },
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "mutual → 3 is unhappy",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "The rank table costs O(n²) to build, and then each of the n² candidate pairs is checked in O(1): **O(n²) time, O(n²) space** - the expected interview solution.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "unhappy",
              values: ["False", "True", "False", "True"],
              states: { 1: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
