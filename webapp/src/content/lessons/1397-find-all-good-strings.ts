import type { Lesson } from "../../lib/types";

export const findAllGoodStrings: Lesson = {
  question: 1397,
  statement:
    "Given strings `s1`, `s2` (both length `n`) and `evil`, count the strings of length `n` that are lexicographically between `s1` and `s2` inclusive and do not contain `evil` as a substring. Return the count modulo 10⁹ + 7.",
  example: {
    input: 'n = 2, s1 = "aa", s2 = "da", evil = "b"',
    output: "51",
    explanation:
      "Of the 79 strings from aa to da, 51 avoid the letter b: 25 starting with a, 25 starting with c, and the single string da.",
  },
  tags: ["String", "Dynamic Programming", "String Matching"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Generate every length-n string, keep the ones in range that avoid evil.",
      time: "O(26ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "for every string s of length n:",
        "    if s1 <= s <= s2:          # inside the range",
        "        if evil not in s:     # no forbidden substring",
        "            count += 1",
        "return count",
      ],
      code: `import itertools

def find_good_strings(n, s1, s2, evil):
    count = 0
    for chars in itertools.product('abcdefghijklmnopqrstuvwxyz', repeat=n):
        s = ''.join(chars)
        if s1 <= s <= s2 and evil not in s:
            count += 1
    return count`,
      steps: [
        {
          title: "The whole search space",
          body:
            "With `n = 2` there are `26 × 26 = 676` candidate strings. The range `s1 = \"aa\"` to `s2 = \"da\"` keeps only some of them: 26 starting with a, 26 with b, 26 with c, plus the single string `da` - 79 in total.\n\nThe brute force plan is simply to visit all 676 and test each one.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s1", values: ["a", "a"], chars: true },
            { kind: "array", label: "s2", values: ["d", "a"], chars: true },
            { kind: "calc", label: "candidates", left: "26", op: "×", right: "26", result: "676" },
            {
              kind: "vars",
              items: [
                { name: "evil", value: "\"b\"" },
                { name: "in range", value: "79" },
              ],
            },
          ],
        },
        {
          title: "First candidate: aa",
          body:
            "The first generated string is `aa`. It is inside the range, so the only remaining test is `evil not in s`: search every window of length 1 for a `b`.\n\nNo `b` anywhere → it is a good string and `count` becomes 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a"],
              chars: true,
              window: { from: 0, to: 1 },
              caption: "every length-1 window is checked",
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "ab contains b → reject",
          body:
            "The next candidate is `ab`. The window at index 1 is exactly `b`, the forbidden substring, so this string is discarded and `count` stays 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b"],
              chars: true,
              states: { 1: "found" },
              window: { from: 0, to: 1 },
              caption: "evil \"b\" found at index 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "The a-block: 25 of 26",
          body:
            "Continuing `ac, ad, …, az`: none of them contains a `b`, because the only position that could hold one is index 1 and only `ab` does.\n\nSo the whole a-block contributes `26 - 1 = 25` good strings.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "tally by first letter",
              entries: [{ key: "a*", value: "25 good / 26", state: "found" }],
            },
            { kind: "vars", items: [{ name: "count", value: "25" }] },
          ],
        },
        {
          title: "The b-block: all 26 die",
          body:
            "Every string from `ba` to `bz` starts with the forbidden letter, so the check fails at index 0 - the rest of the string never matters.\n\nA smarter search would stop after the first character; this one still builds all 26 strings and rejects each.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "?"],
              chars: true,
              states: { 0: "found" },
              caption: "already evil after one character",
            },
            {
              kind: "hash",
              label: "tally by first letter",
              entries: [
                { key: "a*", value: "25 good / 26" },
                { key: "b*", value: "0 good / 26", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The c-block: 25 more",
          body:
            "Strings `ca` to `cz`: only `cb` contains a `b`, so 25 survive. `count` reaches 50.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "tally by first letter",
              entries: [
                { key: "a*", value: "25 good / 26" },
                { key: "b*", value: "0 good / 26", state: "muted" },
                { key: "c*", value: "25 good / 26", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "50" }] },
          ],
        },
        {
          title: "The d-block: just da",
          body:
            "Because `s2 = \"da\"`, the only d-string in range is `da` itself. It contains no `b`, so it counts: `count = 51`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", values: ["d", "a"], chars: true, states: { 0: "active", 1: "active" } },
            {
              kind: "hash",
              label: "tally by first letter",
              entries: [
                { key: "a*", value: "25 good / 26" },
                { key: "b*", value: "0 good / 26", state: "muted" },
                { key: "c*", value: "25 good / 26" },
                { key: "d*", value: "1 good / 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 51",
          body:
            "All 676 strings were generated and 51 passed both tests. Correct - but the work grows by a factor of 26 for every extra character of `n`, so it is hopeless for `n = 500`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "51",
              sub: "26ⁿ candidates - exponential",
            },
          ],
        },
      ],
    },
    {
      id: "bounded-backtracking",
      name: "Bounded backtracking",
      tagline: "Build the string left to right, never leaving [s1, s2], and abandon a branch the moment evil appears.",
      time: "O(26ⁿ) worst case, heavily pruned",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "def dfs(i, built, lo, hi):        # lo/hi: prefix glued to s1/s2",
        "    if i == n:                    # a complete string",
        "        count += 1",
        "        return",
        "    low = s1[i] if lo else 'a'",
        "    high = s2[i] if hi else 'z'",
        "    for c in low..high:",
        "        if evil in built + c:     # prune this branch",
        "            continue",
        "        dfs(i+1, built+c, lo and c==low, hi and c==high)",
        "dfs(0, '', True, True)",
        "return count",
      ],
      code: `def find_good_strings(n, s1, s2, evil):
    count = 0

    def dfs(i, built, lo, hi):
        nonlocal count
        if i == n:
            count += 1
            return
        low = s1[i] if lo else 'a'
        high = s2[i] if hi else 'z'
        for c in map(chr, range(ord(low), ord(high) + 1)):
            nxt = built + c
            if evil in nxt:
                continue
            dfs(i + 1, nxt, lo and c == low, hi and c == high)

    dfs(0, '', True, True)
    return count`,
      steps: [
        {
          title: "Bounds as two glue flags",
          body:
            "Instead of generating everything and filtering, choose each character inside the allowed range. Two flags describe the prefix: `lo` means it is still exactly `s1`'s prefix (so the next char must be at least `s1[i]`), `hi` means it is still exactly `s2`'s prefix (so at most `s2[i]`).\n\nOnce a flag turns False, that side is free and the range opens to `'a'` or `'z'`.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0 · built='' · lo=T · hi=T", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "s1", value: "\"aa\"" },
                { name: "s2", value: "\"da\"" },
                { name: "evil", value: "\"b\"" },
              ],
            },
          ],
        },
        {
          title: "i = 0: first letter a..d",
          body:
            "At the root both flags are True, so `low = s1[0] = 'a'` and `high = s2[0] = 'd'` - only four first letters are possible.\n\nTake `c = 'a'`: `'b'` is not in `'a'`, so recurse. The new flags are `lo = (a == 'a') = True` and `hi = (a == 'd') = False`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=1 · built='a' · lo=T · hi=F", state: "active" },
                { name: "dfs", args: "i=0 · built='' · lo=T · hi=T", state: "waiting" },
              ],
            },
            { kind: "array", label: "built", values: ["a"], chars: true },
          ],
        },
        {
          title: "i = 1: aa is complete",
          body:
            "Now `lo` is True so `low = s1[1] = 'a'`, while `hi` is False so `high = 'z'`. Choosing `c = 'a'` gives `aa` - `'b'` is not in it, so the recursion reaches `i == n` and increments `count`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=2 · built='aa' · leaf", state: "returning" },
                { name: "dfs", args: "i=1 · built='a' · lo=T · hi=F", state: "waiting" },
                { name: "dfs", args: "i=0 · built='' · lo=T · hi=T", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "ab is pruned",
          body:
            "Trying `c = 'b'` gives `ab`, and `'b' in 'ab'` is True - the branch is abandoned with `continue` before any recursion. No `ab?` string will ever be built.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "built", values: ["a", "b"], chars: true, states: { 1: "found" } },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "ac..az: 24 more leaves",
          body:
            "The remaining 24 letters all finish cleanly, so the `a` branch contributes `1 + 24 = 25` complete strings and its frame pops.\n\nCompare with brute force: same 25, but nothing outside the range was ever generated.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0 · built='' · lo=T · hi=T", state: "active" }],
            },
            { kind: "vars", items: [{ name: "a-branch total", value: "25" }] },
          ],
        },
        {
          title: "b is pruned: 26 strings skipped",
          body:
            "Back at `i = 0`, `c = 'b'` makes `built + c = 'b'`, which already contains `evil`. The `continue` fires immediately.\n\nThe entire `b?` subtree - 26 strings - is skipped without being built. That is the whole point of pruning.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "built", values: ["b"], chars: true, states: { 0: "found" } },
            {
              kind: "hash",
              label: "skipped",
              entries: [{ key: "b*", value: "26 strings never visited", state: "muted" }],
            },
          ],
        },
        {
          title: "The c branch: 25",
          body:
            "`c = 'c'` turns both flags False, so `i = 1` ranges over `a..z`. Only `cb` hits the evil check, leaving 25.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=1 · built='c' · lo=F · hi=F", state: "active" },
                { name: "dfs", args: "i=0 · built='' · lo=T · hi=T", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "c-branch total", value: "25" }] },
          ],
        },
        {
          title: "The d branch: da",
          body:
            "`c = 'd'` keeps `hi = True`, so at `i = 1` the upper bound is `s2[1] = 'a'` - the only choice is `da`. It is clean, so it counts once.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "built", values: ["d", "a"], chars: true, states: { 0: "active", 1: "active" } },
            { kind: "vars", items: [{ name: "d-branch total", value: "1" }] },
          ],
        },
        {
          title: "25 + 0 + 25 + 1 = 51",
          body:
            "The root adds its four branches and returns 51. Pruning makes it much faster in practice, but in the worst case (a short or rare `evil`) it still visits exponentially many prefixes - the bound checks alone do not make it polynomial.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "51",
              sub: "pruned, but still exponential worst case",
            },
          ],
        },
      ],
    },
    {
      id: "kmp-digit-dp",
      name: "KMP + memoized DP",
      tagline: "Remember only how much of evil the current suffix matches, and cache every (position, match, tight) state.",
      time: "O(n · |evil| · 26) states",
      space: "O(n · |evil|)",
      pseudocode: [
        "pi = prefix_function(evil)",
        "dfs(i, matched, tight, x):        # ways to extend x[:i]",
        "    if i == n:",
        "        return 1                 # a complete good string",
        "    high = x[i] if tight else 'z'",
        "    total = 0",
        "    for c in 'a'..high:",
        "        mm = matched",
        "        while mm > 0 and evil[mm] != c:",
        "            mm = pi[mm - 1]",
        "        if evil[mm] == c: mm += 1",
        "        if mm < len(evil):        # evil completed -> prune",
        "            total += dfs(i + 1, mm, tight and c == high, x)",
        "    return total",
        "return dfs(s2) - dfs(s1) + is_good(s1)",
      ],
      code: `from functools import lru_cache

def find_good_strings(n, s1, s2, evil):
    MOD, m = 10**9 + 7, len(evil)
    pi = [0] * m
    for i in range(1, m):
        j = pi[i - 1]
        while j and evil[i] != evil[j]:
            j = pi[j - 1]
        pi[i] = j + (evil[i] == evil[j])

    @lru_cache(None)
    def dfs(i, matched, tight, x):
        if i == n:
            return 1
        high = x[i] if tight else 'z'
        total = 0
        for c in map(chr, range(ord('a'), ord(high) + 1)):
            mm = matched
            while mm and evil[mm] != c:
                mm = pi[mm - 1]
            mm += evil[mm] == c
            if mm < m:
                total += dfs(i + 1, mm, tight and c == high, x)
        return total

    return (dfs(0, 0, True, s2) - dfs(0, 0, True, s1) + (evil not in s1)) % MOD`,
      steps: [
        {
          title: "KMP keeps only a number",
          body:
            "Whether the next character completes `evil` depends only on the longest prefix of `evil` that is a suffix of what we have built - call it `matched`. The prefix table `pi` tells us where to fall back on a mismatch, so the state stays a single integer from 0 to `len(evil)`.\n\nFor `evil = \"b\"` the table is just `[0]`.",
          pseudoLine: 1,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "What pi means",
            text:
              "pi[i] is the longest proper prefix of evil[:i+1] that is also a suffix. For 'abab' it is [0,0,1,2]: after matching 'aba', a mismatch falls back to state 1, not 0.",
          },
          visual: [
            { kind: "array", label: "evil", values: ["b"], chars: true },
            { kind: "array", label: "pi", values: [0], indexLabels: [0] },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
          ],
        },
        {
          title: "dfs starts on \"da\", tight",
          body:
            "`dfs(i, matched, tight, x)` counts the ways to finish a string that is already `x[:i]` when `tight`, or free otherwise - always staying `<= x`.\n\nFirst call: `dfs(0, 0, True, \"da\")`. Because `tight` is True, `high = x[0] = 'd'`, so only `a..d` are tried.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0 · matched=0 · tight=T · x=da", state: "active" }],
            },
            { kind: "array", label: "x", values: ["d", "a"], chars: true, states: { 0: "active" } },
          ],
        },
        {
          title: "c = a: no match, go free",
          body:
            "Take `c = 'a'`. The KMP loop: `evil[0] = 'b'` differs from `'a'` and `mm = 0`, so nothing falls back and `mm` stays 0 - `'a'` does not extend any evil prefix.\n\nSince `0 < 1`, recurse: `dfs(1, 0, tight and 'a' == 'd', \"da\")` → `dfs(1, 0, False, \"da\")`.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=1 · matched=0 · tight=F · x=da", state: "active" },
                { name: "dfs", args: "i=0 · matched=0 · tight=T · x=da", state: "waiting" },
              ],
            },
            { kind: "array", label: "built", values: ["a"], chars: true },
          ],
        },
        {
          title: "i = 1: 25 of 26 letters survive",
          body:
            "Now `tight` is False, so `high = 'z'` and all 26 letters are tried. For `c = 'b'` KMP reaches `mm = 1 = len(evil)` and the branch is pruned; the other 25 letters reach `i == n` and return 1 each.\n\nSo this state returns 25 - and it is stored in the memo.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "surviving letters", left: "26", op: "−", right: "1", result: "25", verdictText: "only 'b' completes evil" },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(1, 0, F, da)", value: "25", state: "new" }],
            },
          ],
        },
        {
          title: "c = b at the root: prune",
          body:
            "Back at `i = 0`, `c = 'b'` gives `mm = 1`, so `mm < m` is False and the recursion is skipped. The entire `b?` subtree - 26 strings - dies at one character.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            { kind: "array", label: "built", values: ["b"], chars: true, states: { 0: "found" } },
            { kind: "vars", items: [{ name: "mm", value: "1 = len(evil)" }, { name: "action", value: "prune" }] },
          ],
        },
        {
          title: "c = c: memo hit",
          body:
            "`c = 'c'` also leads to `dfs(1, 0, False, \"da\")` - exactly the key computed two steps ago. `lru_cache` returns 25 instantly instead of walking all 26 letters again.\n\nThat is the exponential-to-polynomial jump: repeated states are computed once.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(1, 0, F, da)", value: "25 · cache hit", state: "found" }],
            },
          ],
        },
        {
          title: "c = d: tight to the end",
          body:
            "`c = 'd'` equals `high`, so the recursion stays tight: `dfs(1, 0, True, \"da\")`. At `i = 1`, `high = x[1] = 'a'`, so only `'a'` is allowed - one completion, `da`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "array", label: "x", values: ["d", "a"], chars: true, states: { 0: "active", 1: "active" } },
            { kind: "vars", items: [{ name: "tight branch", value: "only \"da\"" }] },
          ],
        },
        {
          title: "dfs(\"da\") = 51",
          body:
            "The root sums its branches: `25` (from a) `+ 25` (from c, cached) `+ 1` (from d) `= 51`. This is the number of good strings `<= \"da\"`.",
          pseudoLine: 14,
          codeLine: 25,
          visual: [
            { kind: "calc", left: "25 + 25", op: "+", right: "1", result: "51" },
            { kind: "vars", items: [{ name: "dfs(\"da\")", value: "51" }] },
          ],
        },
        {
          title: "dfs(\"aa\") = 1",
          body:
            "The same function runs on `s1`. Both positions are tight, so `high = 'a'` twice and only the string `aa` is explored: 1.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            { kind: "array", label: "x", values: ["a", "a"], chars: true, states: { 0: "active", 1: "active" } },
            { kind: "vars", items: [{ name: "dfs(\"aa\")", value: "1" }] },
          ],
        },
        {
          title: "51 − 1 + 1 = 51",
          body:
            "Strings `<= s2` minus strings `<= s1` leaves the half-open range `(s1, s2]`; adding back `s1` itself (it is good) gives `[s1, s2]`.\n\n`51 - 1 + 1 = 51`. Every state is computed once, so with n = 500 and |evil| = 50 there are at most 500 × 50 × 2 states per bound instead of 26⁵⁰⁰ strings.",
          pseudoLine: 15,
          codeLine: 27,
          visual: [
            { kind: "calc", left: "51", op: "−", right: "1", result: "50", verdictText: "strings in (aa, da]" },
            { kind: "vars", items: [{ name: "+ is_good(aa)", value: "+1" }] },
            {
              kind: "answer",
              label: "return",
              value: "51",
              sub: "O(n · |evil| · 26) time · O(n · |evil|) space",
            },
          ],
        },
      ],
    },
  ],
};
