import type { Lesson } from "../../lib/types";

export const validPalindromeIII: Lesson = {
  question: 1216,
  statement:
    "Given a string `s` and an integer `k`, return `true` if `s` is a k-palindrome: a string that can be turned into a palindrome by deleting at most `k` characters.",
  example: {
    input: 's = "abcdeca", k = 2',
    output: "true",
    explanation: 'Delete the "b" and the "e" → "acdca", a palindrome, using exactly the 2 allowed deletions.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Compare the two ends: equal → keep both and move in; different → delete one of them and pay 1.",
      time: "O(2^n)",
      space: "O(n)",
      pseudocode: [
        "def solve(i, j):",
        "    if i >= j: return 0",
        "    if s[i] == s[j]:",
        "        return solve(i + 1, j - 1)",
        "    return 1 + min(solve(i + 1, j), solve(i, j - 1))",
        "answer = solve(0, len(s) - 1)",
        "return answer <= k",
      ],
      code: `def valid_palindrome(s, k):
    def solve(i, j):
        if i >= j:
            return 0
        if s[i] == s[j]:
            return solve(i + 1, j - 1)
        return 1 + min(solve(i + 1, j), solve(i, j - 1))
    return solve(0, len(s) - 1) <= k`,
      steps: [
        {
          title: "Both ends match: a == a",
          body:
            "`solve(i, j)` asks one small question: how many deletions make `s[i..j]` a palindrome? At the root the window is `i = 0`, `j = 6`, so the characters in question are `s[0] = 'a'` and `s[6] = 'a'`.\n\nThey are equal - this pair is already symmetric. Keep both and recurse inward to `(1, 5)`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 0: "active", 6: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 6, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "'a'",
              op: "==",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: "keep both, move inward",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 6)", args: "a == a", state: "active" }],
            },
          ],
        },
        {
          title: "Mismatch: b vs c",
          body:
            "Now `i = 1`, `j = 5`: `'b'` and `'c'` differ, so at least one of them must be deleted. The code tries both futures - delete `'b'` → `solve(2, 5)`, or delete `'c'` → `solve(1, 4)` - and adds 1 for the deletion it just spent.\n\nPython evaluates the left branch first.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 0: "visited", 1: "active", 5: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 5, tone: "mint" }],
              connectors: [{ from: 1, to: 5, label: "b ≠ c", tone: "amber" }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'c'", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 5)", args: "b vs c", state: "active" },
                { name: "solve(0, 6)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left branch: c == c",
          body:
            "Inside `solve(2, 5)`: `s[2] = 'c'` and `s[5] = 'c'` match, so both survive for free and the call narrows to `solve(3, 4)`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 1: "visited", 2: "active", 5: "compare" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 5, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "'c'",
              op: "==",
              right: "'c'",
              result: "True",
              verdict: "match",
              verdictText: "keep both",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(2, 5)", args: "c == c", state: "active" },
                { name: "solve(1, 5)", args: "waiting", state: "waiting" },
                { name: "solve(0, 6)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "d vs e → one deletion",
          body:
            "At `(3, 4)` the characters are `'d'` and `'e'` - different again. Both inner calls are single characters (`(4, 4)` and `(3, 3)`), and a single character is already a palindrome needing 0 deletions.\n\nSo this branch computes `1 + min(0, 0) = 1`: one deletion, whichever side we drop.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 4, tone: "mint" }],
              connectors: [{ from: 3, to: 4, label: "d ≠ e", tone: "amber" }],
            },
            { kind: "calc", left: "1 + min(0, 0)", op: "=", right: "1 + 0", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(3, 4)", args: "returns 1", state: "returning" },
                { name: "solve(2, 5)", args: "waiting", state: "waiting" },
                { name: "solve(1, 5)", args: "waiting", state: "waiting" },
                { name: "solve(0, 6)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right branch: b vs e",
          body:
            "Back at `(1, 5)`, the second branch is `solve(1, 4)`. `'b'` and `'e'` differ, so it splits again into `(2, 4)` and `(1, 3)` - and both of those sub-branches work out to 2 deletions.\n\nThis branch therefore costs `1 + min(2, 2) = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 1: "active", 4: "compare", 5: "muted" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 4, tone: "mint" }],
              connectors: [{ from: 1, to: 4, label: "b ≠ e", tone: "amber" }],
            },
            {
              kind: "vars",
              label: "sub-branches",
              items: [
                { name: "solve(2, 4)", value: "2" },
                { name: "solve(1, 3)", value: "2" },
                { name: "min", value: "2", state: "found" },
              ],
            },
            { kind: "calc", left: "1 + min(2, 2)", op: "=", right: "1 + 2", result: "3" },
          ],
        },
        {
          title: "min(1, 3) → 2 deletions",
          body:
            "The left branch returned 1, the right branch returned 3. The cheaper plan wins: `1 + min(1, 3) = 2`.\n\nSo `solve(1, 5) = 2`, and the root - which spent nothing at its matching `'a'` pair - also returns 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              label: "branches of (1, 5)",
              items: [
                { name: "delete b → solve(2, 5)", value: "1", state: "found" },
                { name: "delete c → solve(1, 4)", value: "3" },
              ],
            },
            { kind: "calc", left: "1 + min(1, 3)", op: "=", right: "1 + 1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 5)", args: "returns 2", state: "returning" },
                { name: "solve(0, 6)", args: "returns 2 too", state: "active" },
              ],
            },
          ],
        },
        {
          title: "2 ≤ k = 2 → True",
          body:
            "The root compares the deletion count with the budget: `2 <= 2` is true, so `\"abcdeca\"` is a 2-palindrome.\n\nThe two deletions are `'b'` and `'e'` - what remains is `\"acdca\"`, which reads the same both ways.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 0: "found", 1: "out", 2: "found", 3: "found", 4: "out", 5: "found", 6: "found" },
              caption: "keep a c d c a · delete b and e",
            },
            { kind: "answer", label: "return", value: "True", sub: "2 deletions ≤ k = 2" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "The same recursion, but every interval (i, j) is solved once and stored in a dictionary.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "memo = {}",
        "def solve(i, j):",
        "    if i >= j: return 0",
        "    if (i, j) in memo: return memo[(i, j)]",
        "    if s[i] == s[j]:",
        "        memo[(i, j)] = solve(i + 1, j - 1)",
        "    else:",
        "        memo[(i, j)] = 1 + min(solve(i + 1, j), solve(i, j - 1))",
        "    return memo[(i, j)]",
        "return solve(0, len(s) - 1) <= k",
      ],
      code: `def valid_palindrome(s, k):
    memo = {}
    def solve(i, j):
        if i >= j:
            return 0
        if (i, j) in memo:
            return memo[(i, j)]
        if s[i] == s[j]:
            memo[(i, j)] = solve(i + 1, j - 1)
        else:
            memo[(i, j)] = 1 + min(solve(i + 1, j), solve(i, j - 1))
        return memo[(i, j)]
    return solve(0, len(s) - 1) <= k`,
      steps: [
        {
          title: "A notebook for repeated intervals",
          body:
            "The plain recursion solves the same interval many times: `(3, 4)` is reached from `(2, 5)` and again from `(2, 4)`. Add a dictionary and look every interval up before computing it.\n\n`memo` starts empty; `solve(0, 6)` is called.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 6, tone: "mint" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no intervals solved yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 6)", args: "i = 0 · j = 6", state: "active" }],
            },
          ],
        },
        {
          title: "(0, 6): a == a → (1, 5)",
          body:
            "`s[0] = 'a'` matches `s[6] = 'a'`, so the answer is just `solve(1, 5)` - nothing is deleted here.\n\nNote that `(0, 6)` is not stored yet: an entry is written only after its recursion returns.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 0: "active", 6: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 6, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "'a'",
              op: "==",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: "recurse on (1, 5)",
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "(1, 5): mismatch → try (2, 5) first",
          body:
            "`'b'` vs `'c'` differ, so `solve(1, 5)` needs both `solve(2, 5)` and `solve(1, 4)`. The left one is evaluated first.\n\nNeither is in `memo` yet, so both are real recursive calls.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 0: "visited", 1: "active", 5: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 5, tone: "mint" }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'c'", result: "False" },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no hits for (2, 5) or (1, 4)" },
          ],
        },
        {
          title: "(2, 5): c == c → (3, 4)",
          body:
            "Inside the left branch: `s[2] = 'c'` equals `s[5] = 'c'`, so the interval shrinks to `(3, 4)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 1: "visited", 2: "active", 5: "compare" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 5, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "'c'",
              op: "==",
              right: "'c'",
              result: "True",
              verdict: "match",
              verdictText: "recurse on (3, 4)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(2, 5)", args: "c == c", state: "active" },
                { name: "solve(1, 5)", args: "waiting", state: "waiting" },
                { name: "solve(0, 6)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(3, 4): d vs e → 1 + min(0, 0) = 1",
          body:
            "`'d'` and `'e'` differ. Both sub-intervals are single characters, which hit the base case `i >= j` and return 0 without ever touching the memo.\n\nSo `(3, 4)` computes `1 + min(0, 0) = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "1 + min(0, 0)", op: "=", right: "1 + 0", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(3, 4)", args: "computing 1", state: "active" },
                { name: "solve(2, 5)", args: "waiting", state: "waiting" },
                { name: "solve(1, 5)", args: "waiting", state: "waiting" },
                { name: "solve(0, 6)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return 1 from (3, 4)",
          body:
            "Line 12 hands back the value the assignment on line 11 just wrote: `memo[(3, 4)] = 1` → return 1. Back inside `(2, 5)` - which matched `c == c` - the same value is stored as `memo[(2, 5)] = 1` on line 9 and returned too.\n\nEvery finished interval now leaves a note behind.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3, 4)", value: "1", state: "new" },
                { key: "(2, 5)", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "returned to (1, 5)", value: "left branch = 1" }] },
          ],
        },
        {
          title: "Later (2, 4) asks for (3, 4) → hit",
          body:
            "Now the right branch `solve(1, 4)` runs, and inside it `solve(2, 4)` needs `solve(3, 4)` again. Line 6 finds `(3, 4)` in the dictionary, so line 7 returns 1 immediately.\n\nOne dictionary probe replaces an entire subtree - that is the whole memo idea.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 4, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3, 4)", value: "1", state: "found" },
                { key: "(2, 5)", value: "1", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "solve(3, 4)",
              op: "=",
              right: "memo[(3, 4)]",
              result: "1",
              verdict: "match",
              verdictText: "return instantly",
            },
          ],
        },
        {
          title: "Finally solve(0, 6) = 2 ≤ 2 → True",
          body:
            "The right branch costs 3 and the left costs 1, so `memo[(1, 5)] = 2`, and the root copies it: `memo[(0, 6)] = 2`. Finally `2 <= k = 2` → `True`.\n\nEach of the n(n+1)/2 intervals is computed at most once.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(3, 4)", value: "1" },
                { key: "(2, 5)", value: "1" },
                { key: "(1, 5)", value: "2" },
                { key: "(0, 6)", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "2 ≤ k = 2" },
          ],
        },
      ],
    },
    {
      id: "min-deletions-dp",
      name: "DP table (min deletions)",
      tagline: "Fill an n × n table by interval length: a match copies the diagonal, a mismatch adds 1 to the cheaper neighbour.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "n = len(s)",
        "dp = n × n table of zeros",
        "for length in 2..n:",
        "    for i in 0..n-length:",
        "        j = i + length - 1",
        "        if s[i] == s[j]:",
        "            dp[i][j] = dp[i+1][j-1]",
        "        else:",
        "            dp[i][j] = 1 + min(dp[i+1][j], dp[i][j-1])",
        "return dp[0][n-1] <= k",
      ],
      code: `def valid_palindrome(s, k):
    n = len(s)
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            if s[i] == s[j]:
                dp[i][j] = dp[i + 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1] <= k`,
      steps: [
        {
          title: "A table of intervals",
          body:
            "`dp[i][j]` = minimum deletions to make `s[i..j]` a palindrome. Every interval is computed once from shorter intervals - no call tree at all.\n\nSingle characters are already palindromes, so the diagonal stays 0; the table starts as all zeros and is filled by increasing length.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "a", "b", "c", "d", "e", "c", "a"],
                ["a", "0", "·", "·", "·", "·", "·", "·"],
                ["b", "·", "0", "·", "·", "·", "·", "·"],
                ["c", "·", "·", "0", "·", "·", "·", "·"],
                ["d", "·", "·", "·", "0", "·", "·", "·"],
                ["e", "·", "·", "·", "·", "0", "·", "·"],
                ["c", "·", "·", "·", "·", "·", "0", "·"],
                ["a", "·", "·", "·", "·", "·", "·", "0"],
              ],
              states: {
                "1,1": "found",
                "2,2": "found",
                "3,3": "found",
                "4,4": "found",
                "5,5": "found",
                "6,6": "found",
                "7,7": "found",
              },
              caption: "dp[i][i] = 0 · dp[0][6] (top right) will be the answer",
            },
          ],
        },
        {
          title: "Length 2: every pair differs → 1",
          body:
            "For `dp[0][1]`: `s[0] = 'a'` vs `s[1] = 'b'` differ, so `dp[0][1] = 1 + min(dp[1][1], dp[0][0]) = 1 + min(0, 0) = 1`.\n\nThe same happens to every length-2 interval - no adjacent pair in `\"abcdeca\"` matches, so all six get 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "a", "b", "c", "d", "e", "c", "a"],
                ["a", "0", "1", "·", "·", "·", "·", "·"],
                ["b", "·", "0", "1", "·", "·", "·", "·"],
                ["c", "·", "·", "0", "1", "·", "·", "·"],
                ["d", "·", "·", "·", "0", "1", "·", "·"],
                ["e", "·", "·", "·", "·", "0", "1", "·"],
                ["c", "·", "·", "·", "·", "·", "0", "1"],
                ["a", "·", "·", "·", "·", "·", "·", "0"],
              ],
              states: { "1,2": "active", "2,2": "compare", "1,1": "compare" },
              caption: "dp[0][1] = 1 + min(dp[1][1], dp[0][0])",
            },
            { kind: "calc", left: "1 + min(0, 0)", op: "=", right: "1 + 0", result: "1" },
          ],
        },
        {
          title: "Length 3: still mismatches → 2",
          body:
            "`dp[0][2]`: `'a'` vs `'c'` differ → `1 + min(dp[1][2], dp[0][1]) = 1 + min(1, 1) = 2`.\n\nAll length-3 intervals are mismatches too, so the row of 2s appears just above the 1s.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "a", "b", "c", "d", "e", "c", "a"],
                ["a", "0", "1", "2", "·", "·", "·", "·"],
                ["b", "·", "0", "1", "2", "·", "·", "·"],
                ["c", "·", "·", "0", "1", "2", "·", "·"],
                ["d", "·", "·", "·", "0", "1", "2", "·"],
                ["e", "·", "·", "·", "·", "0", "1", "2"],
                ["c", "·", "·", "·", "·", "·", "0", "1"],
                ["a", "·", "·", "·", "·", "·", "·", "0"],
              ],
              states: { "1,3": "active", "2,3": "compare", "1,2": "compare" },
              caption: "dp[0][2] = 1 + min(dp[1][2], dp[0][1])",
            },
            { kind: "calc", left: "1 + min(1, 1)", op: "=", right: "1 + 1", result: "2" },
          ],
        },
        {
          title: "Length 4: c == c → copy the diagonal",
          body:
            "`dp[2][5]`: `s[2] = 'c'` equals `s[5] = 'c'` - both ends can stay, so no deletion is spent and the cell simply copies the interval inside them: `dp[2][5] = dp[3][4] = 1`.\n\nThe two neighbours `(0, 3)` and `(1, 4)` are mismatches (both 3), computed earlier in the same length pass.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "a", "b", "c", "d", "e", "c", "a"],
                ["a", "0", "1", "2", "3", "·", "·", "·"],
                ["b", "·", "0", "1", "2", "3", "·", "·"],
                ["c", "·", "·", "0", "1", "2", "1", "·"],
                ["d", "·", "·", "·", "0", "1", "·", "·"],
                ["e", "·", "·", "·", "·", "0", "1", "·"],
                ["c", "·", "·", "·", "·", "·", "0", "1"],
                ["a", "·", "·", "·", "·", "·", "·", "0"],
              ],
              states: { "3,6": "active", "4,5": "compare" },
              caption: "dp[2][5] = dp[3][4] - the 'c' pair is free",
            },
            { kind: "calc", left: "dp[2][5]", op: "=", right: "dp[3][4]", result: "1" },
          ],
        },
        {
          title: "Length 5: dp[1][5] = 1 + min(1, 3)",
          body:
            "`dp[1][5]`: `'b'` vs `'c'` differ → `1 + min(dp[2][5], dp[1][4]) = 1 + min(1, 3) = 2`.\n\nDeleting the `'b'` end costs 1 more on top of the 1 deletion already solved for `\"cdec\"`; deleting the `'c'` end would cost 3. Take the cheap one.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "a", "b", "c", "d", "e", "c", "a"],
                ["a", "0", "1", "2", "3", "4", "·", "·"],
                ["b", "·", "0", "1", "2", "3", "2", "·"],
                ["c", "·", "·", "0", "1", "2", "1", "·"],
                ["d", "·", "·", "·", "0", "1", "2", "3"],
                ["e", "·", "·", "·", "·", "0", "1", "2"],
                ["c", "·", "·", "·", "·", "·", "0", "1"],
                ["a", "·", "·", "·", "·", "·", "·", "0"],
              ],
              states: { "2,6": "active", "3,6": "compare", "2,5": "compare" },
              caption: "dp[1][5] = 1 + min(dp[2][5], dp[1][4])",
            },
            { kind: "calc", left: "1 + min(1, 3)", op: "=", right: "1 + 1", result: "2" },
          ],
        },
        {
          title: "Length 6: dp[0][5] = 1 + min(2, 4)",
          body:
            "`dp[0][5]`: `'a'` vs `'c'` differ → `1 + min(dp[1][5], dp[0][4]) = 1 + min(2, 4) = 3`.\n\n`dp[0][4]` is expensive (4) because the lone `'a'` and `'e'` ends never agree; `dp[1][5]` is the better neighbour.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "a", "b", "c", "d", "e", "c", "a"],
                ["a", "0", "1", "2", "3", "4", "3", "·"],
                ["b", "·", "0", "1", "2", "3", "2", "·"],
                ["c", "·", "·", "0", "1", "2", "1", "2"],
                ["d", "·", "·", "·", "0", "1", "2", "3"],
                ["e", "·", "·", "·", "·", "0", "1", "2"],
                ["c", "·", "·", "·", "·", "·", "0", "1"],
                ["a", "·", "·", "·", "·", "·", "·", "0"],
              ],
              states: { "1,6": "active", "2,6": "compare", "1,5": "compare" },
              caption: "dp[0][5] = 1 + min(dp[1][5], dp[0][4])",
            },
            { kind: "calc", left: "1 + min(2, 4)", op: "=", right: "1 + 2", result: "3" },
          ],
        },
        {
          title: "Final interval: a == a",
          body:
            "The last cell is the whole string: `dp[0][6]`. Its ends match (`'a'` and `'a'`), so it copies the inside: `dp[0][6] = dp[1][5] = 2`.\n\nTwo deletions are enough - the same `'b'` and `'e'` as in the recursion.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "a", "b", "c", "d", "e", "c", "a"],
                ["a", "0", "1", "2", "3", "4", "3", "2"],
                ["b", "·", "0", "1", "2", "3", "2", "3"],
                ["c", "·", "·", "0", "1", "2", "1", "2"],
                ["d", "·", "·", "·", "0", "1", "2", "3"],
                ["e", "·", "·", "·", "·", "0", "1", "2"],
                ["c", "·", "·", "·", "·", "·", "0", "1"],
                ["a", "·", "·", "·", "·", "·", "·", "0"],
              ],
              states: { "1,7": "active", "2,6": "compare" },
              caption: "dp[0][6] = dp[1][5]",
            },
            { kind: "calc", left: "dp[0][6]", op: "=", right: "dp[1][5]", result: "2" },
          ],
        },
        {
          title: "2 ≤ k = 2 → True",
          body:
            "The return line compares the corner cell with the budget: `dp[0][6] = 2` and `2 <= 2` → `True`.\n\nThe table fills n²/2 cells, each from two or three neighbours: O(n²) time and space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "a", "b", "c", "d", "e", "c", "a"],
                ["a", "0", "1", "2", "3", "4", "3", "2"],
                ["b", "·", "0", "1", "2", "3", "2", "3"],
                ["c", "·", "·", "0", "1", "2", "1", "2"],
                ["d", "·", "·", "·", "0", "1", "2", "3"],
                ["e", "·", "·", "·", "·", "0", "1", "2"],
                ["c", "·", "·", "·", "·", "·", "0", "1"],
                ["a", "·", "·", "·", "·", "·", "·", "0"],
              ],
              states: { "1,7": "found" },
              caption: "answer lives in the top-right corner",
            },
            { kind: "answer", label: "return", value: "True", sub: "dp[0][6] = 2 ≤ k = 2" },
          ],
        },
      ],
    },
    {
      id: "lps-rolling-rows",
      name: "Longest palindromic subsequence",
      tagline: "Find the longest palindromic subsequence with two rolling rows, then check n − LPS ≤ k.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(s)",
        "prev = [0] * n              # row i + 1",
        "for i in n-1 down to 0:",
        "    cur = [0] * n",
        "    cur[i] = 1              # a single character",
        "    for j in i+1..n-1:",
        "        if s[i] == s[j]:",
        "            cur[j] = 2 + prev[j-1]",
        "        else:",
        "            cur[j] = max(prev[j], cur[j-1])",
        "    prev = cur",
        "return n - prev[n-1] <= k",
      ],
      code: `def valid_palindrome(s, k):
    n = len(s)
    prev = [0] * n
    for i in range(n - 1, -1, -1):
        cur = [0] * n
        cur[i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]:
                cur[j] = 2 + prev[j - 1]
            else:
                cur[j] = max(prev[j], cur[j - 1])
        prev = cur
    return n - prev[n - 1] <= k`,
      steps: [
        {
          title: "Keep the longest palindrome inside",
          body:
            "The most characters we can keep are those of the **longest palindromic subsequence** (LPS) - a palindrome hidden inside `s`, not necessarily contiguous. Everything else has to be deleted.\n\nSo `min deletions = n - LPS`, and `s` is a k-palindrome exactly when `n - LPS <= k`. We build LPS bottom-up, keeping only two rows: `prev` (row i + 1) and `cur` (row i).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
            },
            { kind: "vars", items: [{ name: "n", value: "7" }, { name: "k", value: "2" }] },
            { kind: "calc", label: "the goal", left: "min deletions", op: "=", right: "n − LPS", result: "?" },
          ],
        },
        {
          title: "i = 6: a single character is 1",
          body:
            "Start at the bottom right. For `i = 6` the inner loop is empty - just one character - so `cur[6] = 1`, and this row becomes `prev` for the next iteration.\n\nEverything else in the row is still 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "array",
              label: "prev (row i + 1)",
              values: [0, 0, 0, 0, 0, 0, 0],
            },
            {
              kind: "array",
              label: "cur (row i)",
              values: [0, 0, 0, 0, 0, 0, 1],
              states: { 6: "found" },
            },
          ],
        },
        {
          title: "i = 5, j = 6: c vs a → max(1, 1)",
          body:
            "`s[5] = 'c'` and `s[6] = 'a'` differ, so `cur[6] = max(prev[6], cur[5]) = max(1, 1) = 1`.\n\nMeaning: the LPS of `\"ca\"` is 1 - take the best of dropping either end.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 5: "active", 6: "compare" },
              pointers: [{ name: "i", index: 5 }, { name: "j", index: 6, tone: "mint" }],
            },
            {
              kind: "array",
              label: "prev (row 6)",
              values: [0, 0, 0, 0, 0, 0, 1],
              states: { 6: "compare" },
            },
            {
              kind: "array",
              label: "cur (row 5)",
              values: [0, 0, 0, 0, 0, 1, 1],
              states: { 5: "active", 6: "found" },
            },
            { kind: "calc", left: "max(prev[6], cur[5])", op: "=", right: "max(1, 1)", result: "1" },
          ],
        },
        {
          title: "i = 2, j = 5: c == c → 2 + prev[4]",
          body:
            "Jump ahead to the first real match. `s[2] = 'c'` equals `s[5] = 'c'`, so this pair wraps around the inside interval `(3, 4)` whose LPS sits in `prev[4] = 1` (one of the two characters).\n\n`cur[5] = 2 + 1 = 3`: the palindrome `\"cec\"` (or `\"cdc\"`).",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 2: "active", 5: "compare" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 5, tone: "mint" }],
              connectors: [{ from: 2, to: 5, label: "c = c", tone: "mint" }],
            },
            {
              kind: "array",
              label: "prev (row 3)",
              values: [0, 0, 0, 1, 1, 1, 1],
              states: { 4: "compare" },
            },
            {
              kind: "array",
              label: "cur (row 2)",
              values: [0, 0, 1, 1, 1, 3, "·"],
              states: { 5: "found" },
            },
            { kind: "calc", left: "2 + prev[4]", op: "=", right: "2 + 1", result: "3" },
          ],
        },
        {
          title: "i = 2, j = 6: c vs a → max(1, 3)",
          body:
            "The next cell in the same row: `'c'` vs `'a'` differ, so `cur[6] = max(prev[6], cur[5]) = max(1, 3) = 3`.\n\nThe match found at `j = 5` is carried rightward - the LPS of `\"cdeca\"` is still 3.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 2: "active", 6: "compare" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 6, tone: "mint" }],
            },
            {
              kind: "array",
              label: "prev (row 3)",
              values: [0, 0, 0, 1, 1, 1, 1],
              states: { 6: "compare" },
            },
            {
              kind: "array",
              label: "cur (row 2)",
              values: [0, 0, 1, 1, 1, 3, 3],
              states: { 5: "compare", 6: "found" },
            },
            { kind: "calc", left: "max(prev[6], cur[5])", op: "=", right: "max(1, 3)", result: "3" },
          ],
        },
        {
          title: "i = 1, j = 5: b vs c → max(3, 1)",
          body:
            "Row 1. At `j = 5`, `'b'` and `'c'` differ: `cur[5] = max(prev[5], cur[4]) = max(3, 1) = 3`.\n\nHere `prev[5] = 3` is the `\"cec\"` match from the row below - mismatches inherit it instead of losing it.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 1: "active", 5: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 5, tone: "mint" }],
            },
            {
              kind: "array",
              label: "prev (row 2)",
              values: [0, 0, 1, 1, 1, 3, 3],
              states: { 5: "compare" },
            },
            {
              kind: "array",
              label: "cur (row 1)",
              values: [0, 1, 1, 1, 1, 3, "·"],
              states: { 4: "compare", 5: "found" },
            },
            { kind: "calc", left: "max(prev[5], cur[4])", op: "=", right: "max(3, 1)", result: "3" },
          ],
        },
        {
          title: "i = 0, j = 6: a == a → 2 + prev[5]",
          body:
            "The last row, last cell. `s[0] = 'a'` equals `s[6] = 'a'`, so `cur[6] = 2 + prev[5] = 2 + 3 = 5`.\n\nLPS = 5: `\"acdca\"` (or `\"abcba\"`).",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "c", "a"],
              states: { 0: "active", 6: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 6, tone: "mint" }],
              connectors: [{ from: 0, to: 6, label: "a = a", tone: "mint" }],
            },
            {
              kind: "array",
              label: "prev (row 1)",
              values: [0, 1, 1, 1, 1, 3, 3],
              states: { 5: "compare" },
            },
            {
              kind: "array",
              label: "cur (row 0)",
              values: [1, 1, 1, 1, 1, 3, 5],
              states: { 6: "found" },
            },
            { kind: "calc", left: "2 + prev[5]", op: "=", right: "2 + 3", result: "5" },
          ],
        },
        {
          title: "7 − 5 = 2 ≤ 2 → True",
          body:
            "The final row ends with `LPS = 5`, so the minimum number of deletions is `7 - 5 = 2`. Since `2 <= k = 2`, the string is a 2-palindrome.\n\nOnly two rows of length n are ever alive - O(n²) time but just O(n) space.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "min deletions",
              left: "n − LPS",
              op: "=",
              right: "7 − 5",
              result: "2",
              verdict: "match",
              verdictText: "2 ≤ k = 2",
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
