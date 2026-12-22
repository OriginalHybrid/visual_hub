import type { Lesson } from "../../lib/types";

export const countDifferentPalindromicSubsequences: Lesson = {
  question: 730,
  statement:
    "Given a string `s`, count how many **different** non-empty palindromic subsequences it contains, modulo `10^9 + 7`. A subsequence deletes characters without reordering the rest, so `bb` from `bccb` can be built from indices 0 and 3 - and equal strings count only once.",
  example: {
    input: 's = "bccb"',
    output: "6",
    explanation: 'The distinct ones are "b", "c", "bb", "cc", "bcb" and "bccb".',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "enumerate-masks",
      name: "Enumerate every subsequence",
      tagline: "Each bitmask picks a subsequence; keep it in a set when it reads the same forwards and backwards.",
      time: "O(2ⁿ · n)",
      space: "O(2ⁿ)",
      pseudocode: [
        "seen = set()",
        "for mask in range(1, 1 << n):",
        "    sub = ''.join(s[i] for i in range(n) if mask & (1 << i))",
        "    if sub == sub[::-1]:",
        "        seen.add(sub)",
        "return len(seen)",
      ],
      code: `def count_palindromic_subsequences(s):
    seen = set()
    for mask in range(1, 1 << len(s)):
        sub = "".join(s[i] for i in range(len(s)) if mask & (1 << i))
        if sub == sub[::-1]:
            seen.add(sub)
    return len(seen)`,
      steps: [
        {
          title: "15 masks to try",
          body:
            "A subsequence is any subset of indices kept in order - exactly what a bitmask encodes. For n = 4 there are 2⁴ − 1 = 15 non-empty masks.\n\n`seen` collects palindromic ones as strings, so duplicates collapse automatically.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "masks", value: "15" },
                { name: "seen", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mask = 1 → 'b'",
          body:
            "Mask 1 keeps only index 0, so the subsequence is `'b'`.\n\nCompare it with its reverse before adding anything: `'b' == 'b'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "palindrome" },
            { kind: "hash", label: "seen", entries: [{ key: "b", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "mask = 2 → 'c'",
          body:
            "Mask 2 is index 1: `'c'` equals its own reverse, so the set grows again.\n\nSingle letters are always palindromes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 1: "active" },
            },
            { kind: "calc", left: "'c'", op: "==", right: "'c'", result: "True", verdict: "match", verdictText: "palindrome" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "b", value: "✓" },
                { key: "c", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask = 3 → 'bc' is not",
          body:
            "Mask 3 keeps indices 0 and 1: `'bc'`. Its reverse is `'cb'`.\n\nNot equal, so nothing is added - and the same happens for every mask whose characters do not mirror.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", left: "'bc'", op: "==", right: "'cb'", result: "False" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "b", value: "✓" },
                { key: "c", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "mask = 6 → 'cc'",
          body:
            "Mask 6 keeps indices 1 and 2 - the two c's. `'cc'` reversed is `'cc'`, a new distinct string.\n\nNote that `'c'` is already in the set; only the longer one is new.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 1: "active", 2: "active" },
              connectors: [{ from: 1, to: 2, label: "cc", tone: "mint" }],
            },
            { kind: "calc", left: "'cc'", op: "==", right: "'cc'", result: "True", verdict: "match", verdictText: "palindrome" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "b", value: "✓" },
                { key: "c", value: "✓" },
                { key: "cc", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask = 9 → 'bb'",
          body:
            "Mask 9 is binary 1001: indices 0 and 3, the two ends.\n\nThe subsequence is `'bb'` - equal to its reverse, and not yet in the set.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 0: "active", 3: "active" },
              connectors: [{ from: 0, to: 3, label: "b … b", tone: "mint" }],
            },
            { kind: "calc", left: "'bb'", op: "==", right: "'bb'", result: "True", verdict: "match", verdictText: "palindrome" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "b", value: "✓" },
                { key: "c", value: "✓" },
                { key: "cc", value: "✓" },
                { key: "bb", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask = 11 → 'bcb'",
          body:
            "Mask 11 keeps indices 0, 1 and 3: `'bcb'`. The outer b's mirror each other around the c.\n\nAnother new palindrome.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 0: "active", 1: "active", 3: "active" },
              connectors: [{ from: 0, to: 3, label: "b … b", tone: "mint" }],
            },
            { kind: "calc", left: "'bcb'", op: "==", right: "'bcb'", result: "True", verdict: "match", verdictText: "palindrome" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "b", value: "✓" },
                { key: "c", value: "✓" },
                { key: "cc", value: "✓" },
                { key: "bb", value: "✓" },
                { key: "bcb", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask = 15 → 'bccb'",
          body:
            "The full mask keeps everything: `'bccb'`, the whole string, which is a palindrome too.\n\nThe remaining masks are duplicates or non-palindromes, so the set is now complete.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "'bccb'", op: "==", right: "'bccb'", result: "True", verdict: "match", verdictText: "palindrome" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "b", value: "✓" },
                { key: "c", value: "✓" },
                { key: "cc", value: "✓" },
                { key: "bb", value: "✓" },
                { key: "bcb", value: "✓" },
                { key: "bccb", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the set size",
          body:
            "Six distinct palindromic subsequences were collected. The approach is correct but exponential: every extra character doubles the number of masks.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "seen (final)",
              entries: [
                { key: "b", value: "✓", state: "found" },
                { key: "c", value: "✓", state: "found" },
                { key: "bb", value: "✓", state: "found" },
                { key: "cc", value: "✓", state: "found" },
                { key: "bcb", value: "✓", state: "found" },
                { key: "bccb", value: "✓", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: "the size of the set" },
          ],
        },
      ],
    },
    {
      id: "memoized-intervals",
      name: "Memoized intervals (sets)",
      tagline: "Build the set of palindromes for each interval from its two sub-intervals, wrapping with the ends when they match.",
      time: "O(n²) intervals · sets can blow up",
      space: "O(n²) memo entries",
      pseudocode: [
        "def dp(i, j):                    # distinct palindromes in s[i..j]",
        "    if i > j: return set()",
        "    if i == j: return {s[i]}",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    result = dp(i+1, j) | dp(i, j-1)",
        "    if s[i] == s[j]:",
        "        result.add(s[i]); result.add(s[i] + s[j])",
        "        for p in dp(i+1, j-1):",
        "            result.add(s[i] + p + s[j])",
        "    memo[(i, j)] = result",
        "    return result",
        "return len(dp(0, n-1))",
      ],
      code: `def count_palindromic_subsequences(s):
    memo = {}

    def dp(i, j):
        if i > j:
            return set()
        if i == j:
            return {s[i]}
        if (i, j) in memo:
            return memo[(i, j)]
        result = dp(i + 1, j) | dp(i, j - 1)
        if s[i] == s[j]:
            result.add(s[i])
            result.add(s[i] + s[j])
            for p in dp(i + 1, j - 1):
                result.add(s[i] + p + s[j])
        memo[(i, j)] = result
        return result

    return len(dp(0, len(s) - 1))`,
      steps: [
        {
          title: "dp(0, 3): split into two halves",
          body:
            "`dp(i, j)` returns the **set** of distinct palindromes in s[i..j]. Every palindrome either avoids i or avoids j, so the base is the union `dp(i+1, j) | dp(i, j-1)`.\n\nFor [0..3] that is dp(1, 3) ∪ dp(0, 2) - the two calls waiting under the active one.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              window: { from: 0, to: 3 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(0, 3)", args: "bccb", state: "active" },
                { name: "dp(1, 3)", args: "ccb", state: "waiting" },
                { name: "dp(0, 2)", args: "bcc", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Ends match: 'b' == 'b'",
          body:
            "The union is only the base. Because s[0] and s[3] are both `'b'`, every palindrome inside can also be wrapped in b…b - but that happens after the recursion returns.\n\nCompute the comparison first.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 0: "compare", 3: "compare" },
              window: { from: 0, to: 3 },
              connectors: [{ from: 0, to: 3, label: "b = b", tone: "mint" }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "wrapping will apply" },
          ],
        },
        {
          title: "dp(2, 3): ends differ → union bases",
          body:
            "The right child [2..3] = `cb` has different ends, so its answer is just dp(3, 3) ∪ dp(2, 2) = {b} ∪ {c}.\n\nNo wrapping, no extra strings.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              window: { from: 2, to: 3 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(2, 3)", args: "cb", state: "active" },
                { name: "dp(3, 3)", args: "b", state: "done" },
                { name: "dp(2, 2)", args: "c", state: "done" },
              ],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "b", value: "✓", state: "new" },
                { key: "c", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dp(1, 2): union the bases",
          body:
            "Now the left child [1..2] = `cc`. Its base union is dp(2, 2) ∪ dp(1, 1) = {c} ∪ {c} = {c} - both halves name the same letter.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              window: { from: 1, to: 2 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(1, 2)", args: "cc", state: "active" },
                { name: "dp(2, 2)", args: "c", state: "done" },
                { name: "dp(1, 1)", args: "c", state: "done" },
              ],
            },
            { kind: "hash", label: "result", entries: [{ key: "c", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Ends match → wrap into 'cc'",
          body:
            "s[1] == s[2] == `'c'`. Add the single letter `'c'` (already there) and the double `'cc'`. Then wrap every palindrome of dp(2, 1) - the empty interval - which adds nothing.\n\nResult: {c, cc}.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
              connectors: [{ from: 1, to: 2, label: "c = c", tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(1, 2)", args: "cc", state: "active" },
                { name: "dp(2, 1)", args: "i > j → ∅", state: "done" },
              ],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "c", value: "✓ (already there)", state: "found" },
                { key: "cc", value: "✓ wrapped", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dp(1, 3) = {b,c} ∪ {c,cc}",
          body:
            "Both children of [1..3] are ready: dp(2, 3) = {b, c} and dp(1, 2) = {c, cc}. Its ends `'c'` and `'b'` differ, so no wrapping - just the union.\n\nResult: {b, c, cc}.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              window: { from: 1, to: 3 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dp(1, 3)", args: "ccb → {b, c, cc}", state: "returning" }],
            },
            {
              kind: "hash",
              label: "dp(1, 3)",
              entries: [
                { key: "b", value: "✓" },
                { key: "c", value: "✓" },
                { key: "cc", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dp(0, 1) = {b} ∪ {c}",
          body:
            "The other side of the root needs dp(0, 2), which first needs [0..1] = `bc`: different ends → {b} ∪ {c}.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              window: { from: 0, to: 1 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(0, 1)", args: "bc", state: "active" },
                { name: "dp(0, 3)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "hash", label: "dp(0, 1)", entries: [{ key: "b", value: "✓" }, { key: "c", value: "✓" }] },
          ],
        },
        {
          title: "dp(0, 2) = {c,cc} ∪ {b,c}",
          body:
            "[0..2] = `bcc` has `'b'` versus `'c'` at the ends - different again, so only the union of dp(1, 2) and dp(0, 1): {b, c, cc}.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              window: { from: 0, to: 2 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dp(0, 2)", args: "bcc → {b, c, cc}", state: "returning" }],
            },
            {
              kind: "hash",
              label: "dp(0, 2)",
              entries: [
                { key: "b", value: "✓" },
                { key: "c", value: "✓" },
                { key: "cc", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "dp(0, 3): wrap the middle",
          body:
            "Back at the root: the union is dp(1, 3) ∪ dp(0, 2) = {b, c, cc}. The ends match, so add `'b'` and `'bb'`, then wrap each palindrome of dp(1, 2) = {c, cc}:\n\n`b + c + b` = bcb and `b + cc + b` = bccb. Six distinct palindromes, no duplicates.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "dp(0, 3)",
              entries: [
                { key: "b", value: "✓" },
                { key: "c", value: "✓" },
                { key: "cc", value: "✓" },
                { key: "bb", value: "✓ new", state: "new" },
                { key: "bcb", value: "✓ wrapped", state: "new" },
                { key: "bccb", value: "✓ wrapped", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return len = 6",
          body:
            "`len(dp(0, 3))` counts the set. Thanks to `memo` each of the n(n+1)/2 intervals is solved once - but each memo entry can hold exponentially many strings.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "6", sub: "b, c, bb, cc, bcb, bccb" },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP",
      tagline: "Fill dp[i][j] by increasing length: subtract the double-counted middle, and when the ends match, wrap the inside and correct duplicates.",
      time: "O(n²) states · O(n) scan each",
      space: "O(n²)",
      pseudocode: [
        "n = len(s); MOD = 10**9 + 7",
        "dp = [[0]*n for _ in range(n)]",
        "for i in range(n): dp[i][i] = 1",
        "for length in range(2, n + 1):",
        "    for i in range(n - length + 1):",
        "        j = i + length - 1",
        "        if s[i] != s[j]:",
        "            dp[i][j] = dp[i+1][j] + dp[i][j-1] - dp[i+1][j-1]",
        "        else:",
        "            lo, hi = i + 1, j - 1",
        "            while lo <= hi and s[lo] != s[i]: lo += 1",
        "            while lo <= hi and s[hi] != s[i]: hi -= 1",
        "            if lo > hi:    dp[i][j] = 2*dp[i+1][j-1] + 2",
        "            elif lo == hi: dp[i][j] = 2*dp[i+1][j-1] + 1",
        "            else:          dp[i][j] = 2*dp[i+1][j-1] - dp[lo+1][hi-1]",
        "        dp[i][j] %= MOD",
        "return dp[0][n-1]",
      ],
      code: `def count_palindromic_subsequences(s):
    n = len(s)
    MOD = 10 ** 9 + 7
    dp = [[0] * n for _ in range(n)]
    for i in range(n):
        dp[i][i] = 1
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            if s[i] != s[j]:
                dp[i][j] = dp[i + 1][j] + dp[i][j - 1] - dp[i + 1][j - 1]
            else:
                lo, hi = i + 1, j - 1
                while lo <= hi and s[lo] != s[i]: lo += 1
                while lo <= hi and s[hi] != s[i]: hi -= 1
                if lo > hi:
                    dp[i][j] = 2 * dp[i + 1][j - 1] + 2
                elif lo == hi:
                    dp[i][j] = 2 * dp[i + 1][j - 1] + 1
                else:
                    dp[i][j] = 2 * dp[i + 1][j - 1] - dp[lo + 1][hi - 1]
            dp[i][j] %= MOD
    return dp[0][n - 1]`,
      steps: [
        {
          title: "Base cases: one letter → 1",
          body:
            "`dp[i][j]` counts distinct non-empty palindromic subsequences of s[i..j]. A single letter is itself: dp[i][i] = 1.\n\nEverything else starts at 0 and is filled by growing the interval length, so every dependency is already computed.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found", "3,3": "found" },
              caption: "dp[i][j] for i ≤ j · diagonal is the base case",
            },
            { kind: "vars", items: [{ name: "MOD", value: "10⁹ + 7" }] },
          ],
        },
        {
          title: "Length 2 · [0, 1] = 'bc' → 2",
          body:
            "The ends differ, so palindromes of [0..1] are those of [1..1] plus those of [0..0], minus the double-counted [1..0] (empty, 0).\n\nCompute 1 + 1 − 0 = 2: `'b'` and `'c'`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 2, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "active", "0,0": "found", "1,1": "found", "1,0": "muted" },
            },
            { kind: "calc", left: "1 + 1", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Length 2 · [1, 2] = 'cc' → 2",
          body:
            "The ends match (`'c' == 'c'`). Scan inward for other c's: lo = 2 and hi = 1 already cross, so the inner part has no `'c'`.\n\nThat is the `lo > hi` case: 2 · dp[2][1] + 2 = 2 · 0 + 2 = 2, for `'c'` and `'cc'`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
              connectors: [{ from: 1, to: 2, label: "c = c", tone: "mint" }],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 2, 0, 0],
                [0, 1, 2, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "1,2": "active", "2,1": "muted" },
            },
            { kind: "calc", left: "2 · 0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "lo > hi", value: "2 > 1 → no inner c", state: "active" }] },
          ],
        },
        {
          title: "Length 2 · [2, 3] = 'cb' → 2",
          body:
            "Ends differ again → dp[3][3] + dp[2][2] − dp[3][2] = 1 + 1 − 0 = 2.\n\nThe table now has every length-2 interval.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 2, 0, 0],
                [0, 1, 2, 0],
                [0, 0, 1, 2],
                [0, 0, 0, 1],
              ],
              states: { "2,3": "active", "2,2": "found", "3,3": "found", "3,2": "muted" },
            },
            { kind: "calc", left: "1 + 1", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Length 3 · [0, 2] = 'bcc' → 3",
          body:
            "Ends differ → dp[1][2] + dp[0][1] − dp[1][1] = 2 + 2 − 1 = 3.\n\nThe subtracted cell is the intersection of the two smaller intervals - counted twice without it.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 0: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 2, 3, 0],
                [0, 1, 2, 0],
                [0, 0, 1, 2],
                [0, 0, 0, 1],
              ],
              states: { "0,2": "active", "1,2": "found", "0,1": "found", "1,1": "compare" },
            },
            { kind: "calc", left: "2 + 2", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Length 3 · [1, 3] = 'ccb' → 3",
          body:
            "Ends differ → dp[2][3] + dp[1][2] − dp[2][2] = 2 + 2 − 1 = 3.\n\nOnly [0, 3] is left after this.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 1: "active", 3: "active" },
              window: { from: 1, to: 3 },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 2, 3, 0],
                [0, 1, 2, 3],
                [0, 0, 1, 2],
                [0, 0, 0, 1],
              ],
              states: { "1,3": "active", "2,3": "found", "1,2": "found", "2,2": "compare" },
            },
            { kind: "calc", left: "2 + 2", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Length 4 · [0, 3]: match, scan inside",
          body:
            "s[0] == s[3] == `'b'`. Before choosing a formula, find the first b after 0 and the last b before 3.\n\nlo walks 1 → 2 → 3 (both inner letters are c) and crosses hi = 2, so no b exists strictly inside - the second while never runs.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "b"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "active" },
              window: { from: 0, to: 3 },
              pointers: [
                { name: "lo", index: 3, tone: "accent" },
                { name: "hi", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "b = b", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3 (crossed hi)", state: "active" },
                { name: "hi", value: "2 (unchanged)", state: "found" },
                { name: "inside", value: "no b", state: "muted" },
              ],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 2, 3, 0],
                [0, 1, 2, 3],
                [0, 0, 1, 2],
                [0, 0, 0, 1],
              ],
              states: { "0,3": "active", "0,0": "compare", "3,3": "compare" },
            },
          ],
        },
        {
          title: "No inner b → 2·dp[1][2] + 2 = 6",
          body:
            "The `lo > hi` branch applies: the matching ends create `'b'` and `'bb'`, plus a wrapped copy of every palindrome inside [1..2] (there are 2: `'c'` and `'cc'`).\n\n2 · 2 + 2 = 6.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 2, 3, 6],
                [0, 1, 2, 3],
                [0, 0, 1, 2],
                [0, 0, 0, 1],
              ],
              states: { "0,3": "found", "1,2": "compare" },
            },
            { kind: "calc", left: "2 · 2", op: "+", right: "2", result: "6" },
          ],
        },
        {
          title: "Return dp[0][3] = 6",
          body:
            "The answer is the top-right corner: the count for the whole string. Every interval was filled once, in O(n²) cells - and the inner scans can be made O(1) with next/previous occurrence tables.",
          pseudoLine: 17,
          codeLine: 23,
          visual: [
            { kind: "answer", label: "return", value: "6", sub: "O(n²) cells · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
