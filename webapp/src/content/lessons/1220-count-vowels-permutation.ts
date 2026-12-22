import type { Lesson } from "../../lib/types";

export const countVowelsPermutation: Lesson = {
  question: 1220,
  statement:
    "Count the strings of length `n` made of the vowels `a`, `e`, `i`, `o`, `u` where each vowel may only be followed by certain others: `a` → `e`; `e` → `a` or `i`; `i` → `a`, `e`, `o` or `u`; `o` → `i` or `u`; `u` → `a`. Return the count modulo `10⁹ + 7`.",
  example: {
    input: "n = 2",
    output: "10",
    explanation: "The valid strings are ae, ea, ei, ia, ie, io, iu, oi, ou, ua - 10 of them. (n = 1 gives 5.)",
  },
  tags: ["Dynamic Programming"],
  approaches: [
    {
      id: "enumerate-all",
      name: "Enumerate every string",
      tagline: "Build all 5ⁿ vowel strings and keep the ones whose adjacent pairs are allowed.",
      time: "O(5ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        'total = 0',
        'for w in every length-n string over "aeiou":',
        "    if every adjacent pair (w[k], w[k+1]) is allowed:",
        "        total += 1",
        "return total",
      ],
      code: `from itertools import product

def count_vowel_permutation(n):
    allowed = {"a": "e", "e": "ai", "i": "aeou", "o": "iu", "u": "a"}
    total = 0
    for w in product("aeiou", repeat=n):
        if all(w[k + 1] in allowed[w[k]] for k in range(n - 1)):
            total += 1
    return total`,
      steps: [
        {
          title: "n = 2 → 25 candidates",
          body:
            "Every position independently chooses one of the 5 vowels, so there are `5 × 5 = 25` strings of length 2. `total` starts at 0 and every candidate is tested in lexicographic order.\n\nThe map on the right is the rule book: each vowel lists the vowels that may follow it.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "allowed (may follow)",
              entries: [
                { key: "a", value: "e" },
                { key: "e", value: "a i" },
                { key: "i", value: "a e o u" },
                { key: "o", value: "i u" },
                { key: "u", value: "a" },
              ],
            },
            { kind: "calc", label: "candidates", left: "5", op: "×", right: "5", result: "25" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: '"aa": a → a is rejected',
          body:
            "The first candidate is `aa`. Look up `allowed['a'] = 'e'`, then compare the second character: it is `'a'`, not `'e'`.\n\nThe pair fails, so this candidate is skipped and `total` stays 0.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "w",
              chars: true,
              values: ["a", "a"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "k", index: 0 },
                { name: "k+1", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "allowed",
              entries: [
                { key: "a", value: "e", state: "active" },
                { key: "e", value: "a i" },
                { key: "i", value: "a e o u" },
                { key: "o", value: "i u" },
                { key: "u", value: "a" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "w[k+1]", value: "a" },
                { name: "allowed[w[k]]", value: "e" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: '"ae": a → e is allowed',
          body:
            "Next candidate `ae`: `allowed['a'] = 'e'` and the second character is exactly `'e'`, so the pair passes.\n\nThis is the first accepted string: `total = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "w",
              chars: true,
              values: ["a", "e"],
              states: { 0: "active", 1: "found" },
              pointers: [
                { name: "k", index: 0 },
                { name: "k+1", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "total += 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: '"ai": a → i is rejected',
          body:
            "`allowed['a']` is still `'e'`, but now the next character is `'i'` - not allowed. `ao` and `au` fail for the same reason, so the whole `a…` block contributes exactly one string (`ae`).\n\nThe next block starts with `e`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "w",
              chars: true,
              values: ["a", "i"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "k", index: 0 },
                { name: "k+1", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "w[k+1]", value: "i" },
                { name: "allowed[w[k]]", value: "e" },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The e-block: 2 of 5 pass",
          body:
            "Now every candidate starting with `e`: `ea` and `ei` pass (`e` allows `a` and `i`), while `ee`, `eo`, `eu` fail. That is 2 accepted.\n\nAdd them to the running total: `1 + 2 = 3`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "candidates starting with e",
              entries: [
                { key: "ea", value: "e → a ✓", state: "found" },
                { key: "ee", value: "e → e ✗", state: "muted" },
                { key: "ei", value: "e → i ✓", state: "found" },
                { key: "eo", value: "e → o ✗", state: "muted" },
                { key: "eu", value: "e → u ✗", state: "muted" },
              ],
            },
            { kind: "calc", label: "total += 2", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "active" }] },
          ],
        },
        {
          title: "The i-block: 4 of 5 pass",
          body:
            "`i` allows everything except `i`: `ia`, `ie`, `io`, `iu` pass, `ii` fails - 4 accepted.\n\n`3 + 4 = 7`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "candidates starting with i",
              entries: [
                { key: "ia", value: "i → a ✓", state: "found" },
                { key: "ie", value: "i → e ✓", state: "found" },
                { key: "ii", value: "i → i ✗", state: "muted" },
                { key: "io", value: "i → o ✓", state: "found" },
                { key: "iu", value: "i → u ✓", state: "found" },
              ],
            },
            { kind: "calc", label: "total += 4", left: "3", op: "+", right: "4", result: "7" },
            { kind: "vars", items: [{ name: "total", value: "7", state: "active" }] },
          ],
        },
        {
          title: "The o-block: 2 of 5 pass",
          body:
            "`o` allows only `i` or `u`: `oi` and `ou` pass, `oa`, `oe`, `oo` fail - 2 accepted.\n\n`7 + 2 = 9`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "candidates starting with o",
              entries: [
                { key: "oa", value: "o → a ✗", state: "muted" },
                { key: "oe", value: "o → e ✗", state: "muted" },
                { key: "oi", value: "o → i ✓", state: "found" },
                { key: "oo", value: "o → o ✗", state: "muted" },
                { key: "ou", value: "o → u ✓", state: "found" },
              ],
            },
            { kind: "calc", label: "total += 2", left: "7", op: "+", right: "2", result: "9" },
            { kind: "vars", items: [{ name: "total", value: "9", state: "active" }] },
          ],
        },
        {
          title: "The u-block: 1 of 5 passes",
          body:
            "`u` may only be followed by `a`, so only `ua` passes - 1 accepted.\n\n`9 + 1 = 10`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "candidates starting with u",
              entries: [
                { key: "ua", value: "u → a ✓", state: "found" },
                { key: "ue", value: "u → e ✗", state: "muted" },
                { key: "ui", value: "u → i ✗", state: "muted" },
                { key: "uo", value: "u → o ✗", state: "muted" },
                { key: "uu", value: "u → u ✗", state: "muted" },
              ],
            },
            { kind: "calc", label: "total += 1", left: "9", op: "+", right: "1", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Return total = 10",
          body:
            "All 25 candidates were tested and 10 survived. For `n = 1` the pair check never runs and all 5 single vowels count.\n\nThe cost is brutal: 5ⁿ candidates - at n = 10 that is already 9,765,625 strings to build and check.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "candidates", value: "25" },
                { name: "accepted", value: "10", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "10", sub: "n = 2 · every string checked" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table by length",
      tagline: "dp[length][vowel] = strings of that length ending in that vowel. Each row is built from the previous one.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp = [[1, 1, 1, 1, 1]]            # length 1: one string per vowel",
        "for length in 2..n:",
        "    prev = dp[-1]",
        "    new = [prev[e] + prev[i] + prev[u],     # ends in a",
        "           prev[a] + prev[i],              # ends in e",
        "           prev[e] + prev[o],              # ends in i",
        "           prev[i],                       # ends in o",
        "           prev[i] + prev[o]]              # ends in u",
        "    dp.append(new)",
        "return sum(dp[-1]) % MOD",
      ],
      code: `def count_vowel_permutation(n):
    MOD = 10**9 + 7
    dp = [[1, 1, 1, 1, 1]]           # a, e, i, o, u
    for _ in range(2, n + 1):
        a, e, i, o, u = dp[-1]
        dp.append([
            (e + i + u) % MOD,      # ends in a
            (a + i) % MOD,          # ends in e
            (e + o) % MOD,          # ends in i
            i,                     # ends in o
            (i + o) % MOD,         # ends in u
        ])
    return sum(dp[-1]) % MOD`,
      steps: [
        {
          title: "Base row: length 1",
          body:
            "A one-vowel string is always valid, so `dp[0] = [1, 1, 1, 1, 1]`: exactly one string ends in each vowel. Their sum is 5 - the answer for n = 1.\n\nFrom now on, row `k` stores how many length-k strings end in each vowel, and every new row is computed from the one above it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [[1, 1, 1, 1, 1]],
              caption: "columns: a e i o u · this row is length 1",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "sum", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Ending in a: e + i + u",
          body:
            "To end in `a`, the previous vowel must be one that allows `a`: `e`, `i` or `u`. Read those three cells of the last row and add them left to right: `1 + 1 = 2`, then `2 + 1 = 3`.\n\nThe modulo changes nothing yet - 3 is far below 10⁹ + 7.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "prev (length 1)",
              rows: [[1, 1, 1, 1, 1]],
              states: { "0,1": "active", "0,2": "active", "0,4": "active" },
              caption: "columns: a e i o u · e, i, u may be followed by a",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "ends in a", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Ending in e: a + i = 2",
          body:
            "`a` and `i` may both be followed by `e`: `1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "prev (length 1)",
              rows: [[1, 1, 1, 1, 1]],
              states: { "0,0": "active", "0,2": "active" },
              caption: "columns: a e i o u · a, i may be followed by e",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "ends in a", value: "3" }, { name: "ends in e", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Ending in i: e + o = 2",
          body:
            "`e` and `o` may be followed by `i`: `1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "prev (length 1)",
              rows: [[1, 1, 1, 1, 1]],
              states: { "0,1": "active", "0,3": "active" },
              caption: "columns: a e i o u · e, o may be followed by i",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "ends in a", value: "3" },
                { name: "ends in e", value: "2" },
                { name: "ends in i", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Ending in o: copy i = 1",
          body:
            "Only `i` may be followed by `o`, so there is nothing to add - `new_o` is simply the `i` cell: 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "prev (length 1)",
              rows: [[1, 1, 1, 1, 1]],
              states: { "0,2": "active" },
              caption: "columns: a e i o u · only i may be followed by o",
            },
            {
              kind: "vars",
              items: [
                { name: "ends in a", value: "3" },
                { name: "ends in e", value: "2" },
                { name: "ends in i", value: "2" },
                { name: "ends in o", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Ending in u: i + o = 2",
          body:
            "`i` and `o` may be followed by `u`: `1 + 1 = 2`. The new row is complete: `[3, 2, 2, 1, 2]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "prev (length 1)",
              rows: [[1, 1, 1, 1, 1]],
              states: { "0,2": "active", "0,3": "active" },
              caption: "columns: a e i o u · i, o may be followed by u",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "ends in a", value: "3" },
                { name: "ends in e", value: "2" },
                { name: "ends in i", value: "2" },
                { name: "ends in o", value: "1" },
                { name: "ends in u", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Append the row and sum it",
          body:
            "`dp.append(new)` adds `[3, 2, 2, 1, 2]`, and `sum(dp[-1])` adds its five entries: `3 + 2 + 2 + 1 + 2 = 10` - the answer for n = 2.\n\nOne more pass builds `[6, 5, 3, 2, 3]` (sum 19), then rows summing to 35 and 68: the same counts the brute force found, but in n passes instead of 5ⁿ candidates.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 1, 1, 1, 1],
                [3, 2, 2, 1, 2],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found", "1,3": "found", "1,4": "found" },
              caption: "row 1 = length 1 · row 2 = length 2 · columns a e i o u",
            },
            {
              kind: "calc",
              label: "sum",
              left: "3 + 2 + 2",
              op: "+",
              right: "1 + 2",
              result: "10",
              verdict: "match",
              verdictText: "n = 2",
            },
            { kind: "answer", label: "return", value: "10", sub: "O(n) rows, each built in 5 additions" },
          ],
        },
      ],
    },
    {
      id: "rolling-counters",
      name: "Rolling five counters",
      tagline: "Only the last row matters - keep five counters and replace them all at once.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "a = e = i = o = u = 1                # length 1",
        "for _ in range(n - 1):",
        "    na = (e + i + u) % MOD          # ends in a",
        "    ne = (a + i) % MOD              # ends in e",
        "    ni = (e + o) % MOD              # ends in i",
        "    no = i                         # ends in o",
        "    nu = (i + o) % MOD              # ends in u",
        "    a, e, i, o, u = na, ne, ni, no, nu",
        "return (a + e + i + o + u) % MOD",
      ],
      code: `def count_vowel_permutation(n):
    MOD = 10**9 + 7
    a = e = i = o = u = 1
    for _ in range(n - 1):
        na = (e + i + u) % MOD
        ne = (a + i) % MOD
        ni = (e + o) % MOD
        no = i
        nu = (i + o) % MOD
        a, e, i, o, u = na, ne, ni, no, nu
    return (a + e + i + o + u) % MOD`,
      steps: [
        {
          title: "Length 1: five counters at 1",
          body:
            "`a` counts strings ending in `a`, `e` those ending in `e`, and so on. For length 1 each vowel gives exactly one string: all five are 1 and the total is 5.\n\nThe matrix is the transition rule - row = the vowel we end in, column = a vowel that may come before it. Row `a` marks `e`, `i`, `u`: only they may be followed by `a`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "length 1",
              items: [
                { name: "a", value: "1" },
                { name: "e", value: "1" },
                { name: "i", value: "1" },
                { name: "o", value: "1" },
                { name: "u", value: "1" },
              ],
            },
            {
              kind: "matrix",
              label: "transition",
              rows: [
                ["", "a", "e", "i", "o", "u"],
                ["a", 0, 1, 1, 0, 1],
                ["e", 1, 0, 1, 0, 0],
                ["i", 0, 1, 0, 1, 0],
                ["o", 0, 0, 1, 0, 0],
                ["u", 0, 0, 1, 1, 0],
              ],
              caption: "row = ends in · column = came from · a 1 means that pair is allowed",
            },
          ],
        },
        {
          title: "new a = e + i + u = 3",
          body:
            "Row `a` of the rule matrix lights up `e`, `i`, `u`. Add those counters left to right: `1 + 1 = 2`, then `2 + 1 = 3`.\n\nThe result goes into a temporary `na` - the old counters are not touched yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "counters (length 1)",
              rows: [[1, 1, 1, 1, 1]],
              states: { "0,1": "active", "0,2": "active", "0,4": "active" },
              caption: "columns: a e i o u · add the e, i, u cells",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "na", value: "3", state: "new" }] },
          ],
        },
        {
          title: "new e = a + i = 2",
          body:
            "Row `e` marks `a` and `i`: `1 + 1 = 2`, stored as `ne`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "counters (length 1)",
              rows: [[1, 1, 1, 1, 1]],
              states: { "0,0": "active", "0,2": "active" },
              caption: "columns: a e i o u · add the a, i cells",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "na", value: "3" },
                { name: "ne", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "new i = e + o = 2",
          body:
            "Row `i` marks `e` and `o`: `1 + 1 = 2`, stored as `ni`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "counters (length 1)",
              rows: [[1, 1, 1, 1, 1]],
              states: { "0,1": "active", "0,3": "active" },
              caption: "columns: a e i o u · add the e, o cells",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "na", value: "3" },
                { name: "ne", value: "2" },
                { name: "ni", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "new o = i = 1",
          body:
            "Row `o` marks only `i`, so this is a plain copy: `no = i = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "counters (length 1)",
              rows: [[1, 1, 1, 1, 1]],
              states: { "0,2": "active" },
              caption: "columns: a e i o u · copy the i cell",
            },
            {
              kind: "vars",
              items: [
                { name: "na", value: "3" },
                { name: "ne", value: "2" },
                { name: "ni", value: "2" },
                { name: "no", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "new u = i + o = 2",
          body:
            "Row `u` marks `i` and `o`: `1 + 1 = 2`, stored as `nu`. All five new values are ready: `[3, 2, 2, 1, 2]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "counters (length 1)",
              rows: [[1, 1, 1, 1, 1]],
              states: { "0,2": "active", "0,3": "active" },
              caption: "columns: a e i o u · add the i, o cells",
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "na", value: "3" },
                { name: "ne", value: "2" },
                { name: "ni", value: "2" },
                { name: "no", value: "1" },
                { name: "nu", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Replace all five at once",
          body:
            "`a, e, i, o, u = na, ne, ni, no, nu` - the right side was already computed from the old counters, so no assignment can corrupt another.\n\nIf we had written `a = e + i + u` directly, the later `e = a + i` would read the NEW `a` instead of the old 1. That is why the temporaries (or a tuple assignment) matter.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Simultaneous, not sequential",
            text: "Every formula reads the previous length's values. One wrong assignment order and the counts silently drift.",
          },
          visual: [
            {
              kind: "vars",
              label: "length 2",
              items: [
                { name: "a", value: "3", state: "new" },
                { name: "e", value: "2", state: "new" },
                { name: "i", value: "2", state: "new" },
                { name: "o", value: "1", state: "new" },
                { name: "u", value: "2", state: "new" },
              ],
            },
            {
              kind: "matrix",
              label: "counters",
              rows: [[3, 2, 2, 1, 2]],
              caption: "columns: a e i o u · exactly the DP table's second row",
            },
          ],
        },
        {
          title: "Sum: 3 + 2 + 2 + 1 + 2 = 10",
          body:
            "The answer is the sum of the five counters: 10 strings of length 2.\n\nOnly five numbers were ever stored, and one pass replaced them all - O(n) time, O(1) space. The sequence continues 5, 10, 19, 35, 68, …",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "total",
              left: "3 + 2 + 2",
              op: "+",
              right: "1 + 2",
              result: "10",
              verdict: "match",
              verdictText: "n = 2",
            },
            { kind: "answer", label: "return", value: "10", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
