import type { Lesson } from "../../lib/types";

export const encodeStringWithShortestLength: Lesson = {
  question: 471,
  statement:
    "Given a string `s`, encode it so that a consecutive repeated block is written as `k[block]` - the block once, prefixed by how many times it repeats. Return an encoding with the shortest possible length. If encoding a piece does not make it shorter, leave that piece as it is.",
  example: {
    input: 's = "aabcaabcd"',
    output: '"2[aabc]d"',
    explanation: '"aabc" appears twice in a row, so it becomes "2[aabc]"; the trailing "d" stays. Length 8 instead of 9.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "For every substring try three options - keep it, split it, compress a repeated block - with no memory.",
      time: "Exponential",
      space: "O(n²)",
      pseudocode: [
        "def solve(i, j):                    # shortest encoding of s[i..j]",
        "    sub = s[i:j+1]",
        "    best = sub                      # option A: keep it raw",
        "    for k in i..j-1:                # option B: split in two",
        "        cand = solve(i,k) + solve(k+1,j)",
        "        if len(cand) < len(best): best = cand",
        "    pos = (sub+sub).find(sub, 1)    # option C: repeated block",
        "    if pos < len(sub):",
        "        enc = str(len(sub)//pos) + '[' + solve(i, i+pos-1) + ']'",
        "        if len(enc) < len(best): best = enc",
        "    return best",
        "return solve(0, len(s)-1)",
      ],
      code: `def encode(s):
    def solve(i, j):
        sub = s[i:j + 1]
        best = sub
        for k in range(i, j):
            cand = solve(i, k) + solve(k + 1, j)
            if len(cand) < len(best):
                best = cand
        pos = (sub + sub).find(sub, 1)
        if pos < len(sub):
            enc = str(len(sub) // pos) + "[" + solve(i, i + pos - 1) + "]"
            if len(enc) < len(best):
                best = enc
        return best
    return solve(0, len(s) - 1)`,
      steps: [
        {
          title: "Root call: solve(0, 8)",
          body:
            "`solve(i, j)` returns the shortest encoding of `s[i..j]`, so the root call covers the whole string. For any interval three options compete: keep it raw, split it at some `k`, or compress a repeated block.\n\nThe split loop runs first, and every candidate must beat `best` **strictly** - a tie never replaces the raw string.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c", "d"],
              window: { from: 0, to: 8 },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 8, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "sub", value: "aabcaabcd (9)" },
                { name: "best", value: "aabcaabcd (9)" },
              ],
            },
          ],
        },
        {
          title: "Split k = 3: 4 + 5 = 9",
          body:
            "Each split concatenates the best encodings of both halves. At `k = 3` the halves are `s[0..3] = \"aabc\"` and `s[4..8] = \"aabcd\"` - neither compresses, so their encodings are exactly 4 and 5 characters.\n\n`4 + 5 = 9`, which ties the raw string. Since `9 < 9` is false, `best` does not change.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "left  s[0..3]",
              chars: true,
              values: ["a", "a", "b", "c"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "array",
              label: "right  s[4..8]",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare" },
            },
            { kind: "calc", label: "candidate length", left: "4", op: "+", right: "5", result: "9" },
            { kind: "vars", items: [{ name: "best", value: "9 (unchanged)" }] },
          ],
        },
        {
          title: "Splits k = 0..6 all give 9",
          body:
            "The same tie repeats for every earlier split: 1+8, 2+7, 3+6, 4+5, 5+4, 6+3 and 7+2 - all 9. After seven splits `best` is still the raw `\"aabcaabcd\"`.\n\nSo far the split option has gained nothing.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c", "d"],
              window: { from: 0, to: 8 },
            },
            {
              kind: "hash",
              label: "split candidates (length)",
              entries: [
                { key: "k = 0", value: "1 + 8 = 9", state: "muted" },
                { key: "k = 1", value: "2 + 7 = 9", state: "muted" },
                { key: "k = 2", value: "3 + 6 = 9", state: "muted" },
                { key: "k = 3", value: "4 + 5 = 9", state: "muted" },
                { key: "k = 4", value: "5 + 4 = 9", state: "muted" },
                { key: "k = 5", value: "6 + 3 = 9", state: "muted" },
                { key: "k = 6", value: "7 + 2 = 9", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "aabcaabcd (9)" }] },
          ],
        },
        {
          title: "Split k = 7 calls solve(0, 7)",
          body:
            "The last split asks for the encoding of `s[0..7] = \"aabcaabc\"` - 8 characters that happen to be `\"aabc\"` twice. The root cannot compare anything until this recursive call returns.\n\nInside it, `sub = \"aabcaabc\"` and `best` starts at 8.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "active", 8: "muted" },
              window: { from: 0, to: 7 },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 7, tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(0, 7)", args: "sub = 'aabcaabc'", state: "active" },
                { name: "solve(0, 8)", args: "waiting on k = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside solve(0, 7): split k = 3 gives 4 + 4 = 8",
          body:
            "The only split worth watching is `k = 3`: both halves are the same 4-character block `\"aabc\"`, so `solve(0,3) = 4` and `solve(4,7) = 4`.\n\n`4 + 4 = 8` - again exactly the raw length, so the split cannot improve it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s[0..7]",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare", 6: "compare", 7: "compare" },
              window: { from: 0, to: 7 },
            },
            { kind: "calc", label: "candidate length", left: "4", op: "+", right: "4", result: "8" },
            { kind: "vars", items: [{ name: "best", value: "aabcaabc (8)" }] },
          ],
        },
        {
          title: "Repeat check: 'aabcaabc' is 'aabc' twice",
          body:
            "Now the third option. `pos = (sub + sub).find(sub, 1)` looks for `sub` inside the doubled string, starting at index 1. The first hit is at index 4, so `pos = 4 < len(sub) = 8`: the block repeats with period 4.\n\nThe block is encoded recursively - `solve(0, 3) = \"aabc\"` - so `enc = \"2[aabc]\"` with length 7.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sub + sub",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c", "a", "a", "b", "c", "a", "a", "b", "c"],
              window: { from: 4, to: 11 },
              caption: "the first re-occurrence of 'aabcaabc' starts at index 4",
            },
            { kind: "calc", label: "repeat count", left: "8", op: "//", right: "4", result: "2" },
            { kind: "vars", items: [{ name: "pos", value: "4" }, { name: "enc", value: "2[aabc] (7)" }] },
          ],
        },
        {
          title: "7 < 8 → replace best with 2[aabc]",
          body:
            "`len(\"2[aabc]\") = 7` versus `len(\"aabcaabc\") = 8`. This time the strict comparison succeeds and `best` becomes `\"2[aabc]\"`.\n\nBack at the root, the k = 7 candidate is therefore `\"2[aabc]\" + solve(8, 8) = \"2[aabc]\" + \"d\"`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s[0..7]",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "calc", left: "7", op: "<", right: "8", result: "True", verdict: "match", verdictText: "replace best" },
          ],
        },
        {
          title: "Back at the root: 7 + 1 = 8 < 9",
          body:
            "The returned `\"2[aabc]\"` is 7 characters and `solve(8, 8)` is just `\"d\"`, so the k = 7 candidate is `7 + 1 = 8`.\n\nNow `8 < 9`, so `best` finally changes to `\"2[aabc]d\"`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "candidate length", left: "7", op: "+", right: "1", result: "8" },
            { kind: "calc", label: "compare with best", left: "8", op: "<", right: "9", result: "True", verdict: "match", verdictText: "best = 2[aabc]d" },
          ],
        },
        {
          title: "Root repeat check: no smaller period",
          body:
            "Finally the root tries the repeat option on the whole string: `(sub + sub).find(sub, 1)` returns 9 - the full length - because `\"aabcaabcd\"` has no smaller period.\n\n`pos < len(sub)` is `9 < 9` = False, so nothing is encoded at the root.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c", "d"],
              window: { from: 0, to: 8 },
            },
            { kind: "calc", left: "9", op: "<", right: "9", result: "False" },
            { kind: "vars", items: [{ name: "pos", value: "9 (no period)" }] },
          ],
        },
        {
          title: "Return 2[aabc]d",
          body:
            "The best of the three options is returned: `\"2[aabc]d\"`, 8 characters instead of 9.\n\nBut look at the bill: solving this 9-character string took **6943** recursive calls for only 45 distinct intervals - every interval is recomputed dozens of times. The next approach fixes exactly that.",
          pseudoLine: 11,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Each call re-solves both halves from scratch. The number of calls grows exponentially with the string length even though only n² intervals exist.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            { kind: "answer", label: "return", value: "2[aabc]d", sub: "length 8 · 6943 calls for 45 intervals" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "The same recursion, but each interval is solved once and stored in a dictionary.",
      time: "O(n³) on average",
      space: "O(n²)",
      pseudocode: [
        "memo = {}",
        "def solve(i, j):",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    sub = s[i:j+1]",
        "    best = sub",
        "    for k in i..j-1:",
        "        cand = solve(i,k) + solve(k+1,j)",
        "        if len(cand) < len(best): best = cand",
        "    pos = (sub+sub).find(sub, 1)",
        "    if pos < len(sub):",
        "        enc = str(len(sub)//pos) + '[' + solve(i, i+pos-1) + ']'",
        "        if len(enc) < len(best): best = enc",
        "    memo[(i, j)] = best",
        "    return best",
        "return solve(0, len(s)-1)",
      ],
      code: `def encode(s):
    memo = {}
    def solve(i, j):
        if (i, j) in memo:
            return memo[(i, j)]
        sub = s[i:j + 1]
        best = sub
        for k in range(i, j):
            cand = solve(i, k) + solve(k + 1, j)
            if len(cand) < len(best):
                best = cand
        pos = (sub + sub).find(sub, 1)
        if pos < len(sub):
            enc = str(len(sub) // pos) + "[" + solve(i, i + pos - 1) + "]"
            if len(enc) < len(best):
                best = enc
        memo[(i, j)] = best
        return best
    return solve(0, len(s) - 1)`,
      steps: [
        {
          title: "A notebook for repeated intervals",
          body:
            "The recursive call tree solves the same `(i, j)` again and again. Add a dictionary keyed by the interval: look it up before computing, store it right after.\n\n`memo` starts empty and the root call `solve(0, 8)` begins.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c", "d"],
              window: { from: 0, to: 8 },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no entries yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 8)", args: "i = 0 · j = 8", state: "active" }],
            },
          ],
        },
        {
          title: "First solve of (0, 3): store 'aabc'",
          body:
            "Deep inside the k = 3 split, `solve(0, 3)` runs for the first time: `sub = \"aabc\"`, no split beats 4, and the period check finds `pos = 4` - no repetition. The result is `\"aabc\"`.\n\nBefore returning, it is written to the notebook: `memo[(0, 3)] = \"aabc\"`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s[0..3]",
              chars: true,
              values: ["a", "a", "b", "c"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "hash", label: "memo", entries: [{ key: "(0, 3)", value: "aabc", state: "new" }] },
          ],
        },
        {
          title: "solve(0, 7) asks for (0, 3) again → cache hit",
          body:
            "Later the k = 7 branch enters `solve(0, 7)`. Its own k = 3 split calls `solve(0, 3)` - an interval that was already solved.\n\nLine 4 finds `(0, 3)` in the dictionary and returns `\"aabc\"` immediately, without descending at all.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(0, 3)", value: "aabc", state: "found" }] },
            {
              kind: "calc",
              label: "no recursion needed",
              left: "solve(0, 3)",
              op: "=",
              right: "memo[(0, 3)]",
              result: "aabc",
              verdict: "match",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(0, 7)", args: "k = 3 · cache hit", state: "active" },
                { name: "solve(0, 8)", args: "waiting on k = 7", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The repeat check hits the same entry",
          body:
            "`pos = 4`, so the block is exactly `solve(0, 3)` again - another hit - and `enc = \"2[aabc]\"` has length 7.\n\n`7 < 8`, so the repeated block beats the raw `\"aabcaabc\"`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(0, 3)", value: "aabc", state: "found" }] },
            { kind: "calc", label: "encoded length", left: "7", op: "<", right: "8", result: "True", verdict: "match", verdictText: "keep 2[aabc]" },
          ],
        },
        {
          title: "Store (0, 7) = 2[aabc]",
          body:
            "`solve(0, 7)` finishes with `\"2[aabc]\"` and writes it to the notebook under its own key.\n\nNote the key is the **interval**, not the content: `(4, 7)` holds the same `\"aabc\"` but is a separate entry and was computed separately.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(0, 3)", value: "aabc" }, { key: "(4, 7)", value: "aabc" }, { key: "(0, 7)", value: "2[aabc]", state: "new" }] },
          ],
        },
        {
          title: "Root: 7 + 1 = 8 → best = 2[aabc]d",
          body:
            "Back at the root the k = 7 candidate is `7 + 1 = 8`, which beats 9. The root's own period check finds `pos = 9` and adds nothing.\n\nFinal answer for the whole string: `\"2[aabc]d\"`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "7", op: "+", right: "1", result: "8" },
            { kind: "calc", left: "8", op: "<", right: "9", result: "True", verdict: "match", verdictText: "best = 2[aabc]d" },
          ],
        },
        {
          title: "244 calls instead of 6943",
          body:
            "The memo turns the exponential tree into 45 distinct subproblems, each solved once. On this string the same code makes **244** calls instead of 6943 - 199 of them are pure cache hits.\n\nEach interval still does O(n) splits and an O(n) period check, hence O(n³) time on average and O(n²) stored results.",
          pseudoLine: 14,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Memoized recursion",
            text: "Top-down DP: you keep the natural recursion and add memory. The next approach gets the same table by filling it bottom-up.",
          },
          visual: [
            { kind: "hash", label: "memo (sample)", entries: [{ key: "(0, 3)", value: "aabc" }, { key: "(4, 7)", value: "aabc" }, { key: "(0, 7)", value: "2[aabc]" }, { key: "(0, 8)", value: "2[aabc]d", state: "found" }] },
            { kind: "answer", label: "return", value: "2[aabc]d", sub: "244 calls · 45 distinct intervals" },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP",
      tagline: "Fill a table indexed by (start, end), shortest intervals first, so every dependency is ready when needed.",
      time: "O(n³) on average",
      space: "O(n²)",
      pseudocode: [
        "n = len(s)",
        "dp = n × n table, all \"\"",
        "for length in 1..n:",
        "    for i in 0..n-length:",
        "        j = i + length - 1",
        "        sub = s[i:j+1]",
        "        dp[i][j] = sub",
        "        for k in i..j-1:",
        "            cand = dp[i][k] + dp[k+1][j]",
        "            if len(cand) < len(dp[i][j]): dp[i][j] = cand",
        "        pos = (sub+sub).find(sub, 1)",
        "        if pos < len(sub):",
        "            enc = str(len(sub)//pos) + '[' + dp[i][i+pos-1] + ']'",
        "            if len(enc) < len(dp[i][j]): dp[i][j] = enc",
        "return dp[0][n-1]",
      ],
      code: `def encode(s):
    n = len(s)
    dp = [[""] * n for _ in range(n)]
    for length in range(1, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            sub = s[i:j + 1]
            dp[i][j] = sub
            for k in range(i, j):
                cand = dp[i][k] + dp[k + 1][j]
                if len(cand) < len(dp[i][j]):
                    dp[i][j] = cand
            pos = (sub + sub).find(sub, 1)
            if pos < len(sub):
                enc = str(len(sub) // pos) + "[" + dp[i][i + pos - 1] + "]"
                if len(enc) < len(dp[i][j]):
                    dp[i][j] = enc
    return dp[0][n - 1]`,
      steps: [
        {
          title: "A table indexed by intervals",
          body:
            "`dp[i][j]` will hold the shortest encoding of `s[i..j]`. Filling by increasing `length` guarantees that when an interval is processed, both halves of every split and the repeated block are already solved.\n\nWith `n = 9` there are 9·10/2 = 45 intervals to fill.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c", "d"],
            },
            { kind: "hash", label: "dp", entries: [], emptyHint: "45 entries to fill" },
            { kind: "vars", items: [{ name: "n", value: "9" }, { name: "intervals", value: "9·10/2 = 45" }] },
          ],
        },
        {
          title: "Length 1: every character stands alone",
          body:
            "The base case is a single character: no split exists and `pos = 1` is not smaller than the length, so `dp[i][i] = s[i]` for all nine positions.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
            },
            {
              kind: "hash",
              label: "dp (length 1)",
              entries: [
                { key: "dp[0..0]", value: "a" },
                { key: "dp[1..1]", value: "a" },
                { key: "dp[2..2]", value: "b" },
                { key: "dp[3..3]", value: "c" },
                { key: "dp[4..4]", value: "a" },
                { key: "dp[5..5]", value: "a" },
                { key: "dp[6..6]", value: "b" },
                { key: "dp[7..7]", value: "c" },
                { key: "dp[8..8]", value: "d" },
              ],
            },
          ],
        },
        {
          title: "Length 2: 'aa' tries to become 2[a]",
          body:
            "For `[0..1] = \"aa\"`: the split loop has no `k`, so `dp[0..1]` starts as `\"aa\"`. Then the period check: `(sub + sub).find(sub, 1) = 1`, so `pos = 1 < 2`.\n\nThe repeat count is `2 // 1 = 2` and the block `dp[0..0]` is `\"a\"`, giving `enc = \"2[a]\"`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s[0..1]",
              chars: true,
              values: ["a", "a"],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", label: "repeat count", left: "2", op: "//", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "pos", value: "1" }, { name: "enc", value: "2[a] (4)" }] },
          ],
        },
        {
          title: "4 is not < 2 → keep 'aa'",
          body:
            "`\"2[a]\"` is 4 characters while the raw `\"aa\"` is 2. The strict comparison `len(enc) < len(dp[i][j])` fails, so the table keeps `\"aa\"`.\n\nEncoding only pays when the block is long enough to save more than the brackets and digits cost.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "4", op: "<", right: "2", result: "False" },
            { kind: "hash", label: "dp", entries: [{ key: "dp[0..1]", value: "aa", state: "found" }, { key: "dp[4..5]", value: "aa" }] },
          ],
        },
        {
          title: "Length 4: [0..3] = 'aabc'",
          body:
            "Every split ties: `\"a\" + \"abc\"`, `\"aa\" + \"bc\"`, `\"aab\" + \"c\"` - all 4 characters, never less than the raw 4. The period check finds `pos = 4`, no repetition.\n\nSo `dp[0..3] = \"aabc\"`. The same happens to every other 4-character interval - nothing here repeats yet.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s[0..3]",
              chars: true,
              values: ["a", "a", "b", "c"],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "one split", left: "1", op: "+", right: "3", result: "4" },
            { kind: "hash", label: "dp", entries: [{ key: "dp[0..3]", value: "aabc", state: "active" }] },
          ],
        },
        {
          title: "Length 8: [0..7] - splits tie at 8",
          body:
            "`[0..7] = \"aabcaabc\"`. The best split is `dp[0..3] + dp[4..7] = \"aabc\" + \"aabc\"` = 8 characters - the same as the raw string, so nothing improves.\n\nThe table now holds `dp[0..7] = \"aabcaabc\"` and the period check is next.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s[0..7]",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c"],
              window: { from: 0, to: 7 },
            },
            { kind: "calc", label: "best split", left: "4", op: "+", right: "4", result: "8" },
            { kind: "hash", label: "dp", entries: [{ key: "dp[0..3]", value: "aabc" }, { key: "dp[4..7]", value: "aabc" }, { key: "dp[0..7]", value: "aabcaabc (8)", state: "active" }] },
          ],
        },
        {
          title: "Encoded length 7 < 8 → replace",
          body:
            "`pos = 4`, count = `8 // 4 = 2`, and the block `dp[0..3]` is already `\"aabc\"`. So `enc = \"2[aabc]\"` with length 7.\n\n`7 < 8` is true - the repetition wins and `dp[0..7]` becomes `\"2[aabc]\"`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "repeat count", left: "8", op: "//", right: "4", result: "2" },
            { kind: "calc", label: "encoded length", left: "7", op: "<", right: "8", result: "True", verdict: "match", verdictText: "replace" },
            { kind: "hash", label: "dp", entries: [{ key: "dp[0..7]", value: "2[aabc]", state: "found" }] },
          ],
        },
        {
          title: "Length 9: the split k = 7 wins",
          body:
            "For the full string every split gives 9 except `k = 7`: `dp[0..7] + dp[8..8] = 7 + 1 = 8`, which is shorter than the raw 9.\n\nThe period check on `\"aabcaabcd\"` finds `pos = 9`, so no repetition is added. `dp[0..8] = \"2[aabc]d\"`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a", "a", "b", "c", "d"],
              window: { from: 0, to: 8 },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 8, tone: "mint" }],
            },
            { kind: "calc", left: "7", op: "+", right: "1", result: "8" },
            { kind: "calc", left: "8", op: "<", right: "9", result: "True", verdict: "match", verdictText: "split wins" },
          ],
        },
        {
          title: "Return dp[0][8] = 2[aabc]d",
          body:
            "The answer sits in the top-right cell of the table: `dp[0][8] = \"2[aabc]d\"`.\n\nEvery interval is filled once and each fill scans O(n) splits plus an O(n) period check, so the whole table costs O(n³) on average with O(n²) memory - and it gives the optimal answer, unlike a greedy that only compresses the whole string (`\"abbbabbbcabbbabbbc\"` would stay `2[abbbabbbc]` instead of `2[2[abbb]c]`).",
          pseudoLine: 15,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why the table order matters",
            text: "A split [i..j] = [i..k] + [k+1..j] and a period block [i..i+pos-1] always reference strictly shorter intervals, which are already computed.",
          },
          visual: [
            {
              kind: "hash",
              label: "dp (interesting entries)",
              entries: [
                { key: "dp[0..3]", value: "aabc" },
                { key: "dp[4..7]", value: "aabc" },
                { key: "dp[0..7]", value: "2[aabc]" },
                { key: "dp[0..8]", value: "2[aabc]d", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2[aabc]d", sub: "O(n³) average · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
