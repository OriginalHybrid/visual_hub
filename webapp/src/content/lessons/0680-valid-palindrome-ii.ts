import type { Lesson } from "../../lib/types";

export const validPalindromeII: Lesson = {
  question: 680,
  statement:
    "Given a string `s`, return `true` if it can become a palindrome after deleting **at most one** character. Zero deletions are allowed too - a string that is already a palindrome is trivially valid.",
  example: {
    input: 's = "abca"',
    output: "true",
    explanation: 'Delete "b" → "aca", or delete "c" → "aba". One deletion is enough.',
  },
  tags: ["String", "Two Pointers", "Greedy"],
  approaches: [
    {
      id: "try-every-deletion",
      name: "Try every deletion",
      tagline: "Check the original, then delete each character once and check the result.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "if s is a palindrome:",
        "    return True",
        "for i in 0 .. n-1:",
        "    t = s with character i removed",
        "    if t is a palindrome:",
        "        return True",
        "return False",
      ],
      code: `def valid_palindrome(s):
    def is_pal(t):
        return t == t[::-1]
    if is_pal(s):
        return True
    for i in range(len(s)):
        if is_pal(s[:i] + s[i + 1:]):
            return True
    return False`,
      steps: [
        {
          title: "Is abca already a palindrome?",
          body:
            'A palindrome reads the same forwards and backwards, so the test is `t == t[::-1]`. Reverse `"abca"`: the first and last characters stay in place (`a … a`) but the middle swaps to `"cb"`.\n\nThat gives `"acba"` - compare it with the original in the two rows below.',
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "found", 3: "found", 1: "compare", 2: "compare" },
              caption: "ends match: a … a",
            },
            {
              kind: "array",
              label: "reversed(s)",
              chars: true,
              values: ["a", "c", "b", "a"],
              states: { 0: "found", 3: "found", 1: "compare", 2: "compare" },
              caption: "middle differs: c vs b",
            },
          ],
        },
        {
          title: "Not equal → start deleting",
          body:
            '`"abca" != "acba"`, so the original fails and the loop begins. Delete the character at index 0 first, then keep going until some deletion works.\n\nAt most `n` deletions are tried, each palindrome check costs `O(n)` - hence `O(n²)`.',
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "remove index 0",
            },
            { kind: "vars", items: [{ name: "palindrome?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: 'Delete index 0 → "bca"',
          body:
            '`s[:0] + s[1:]` drops the leading `"a"` and leaves `"bca"`. Reverse it: `"acb"`.\n\nBoth strings are shown - the decision comes next.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "t = bca",
              chars: true,
              values: ["b", "c", "a"],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "t", value: '"bca"' }, { name: "reversed(t)", value: '"acb"' }] },
          ],
        },
        {
          title: "b ≠ a → reject, try i = 1",
          body:
            'The first characters already differ: `t[0] = "b"` but `reversed(t)[0] = "a"`. Not a palindrome, so this deletion is rejected and `i` moves to 1.\n\nNo need to look further - one mismatch is enough.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "t vs reversed(t)",
              chars: true,
              values: ["b", "c", "a"],
              states: { 0: "compare" },
              caption: 't[0] = b · reversed(t)[0] = a',
            },
            { kind: "vars", items: [{ name: "palindrome?", value: "no", state: "muted" }, { name: "i", value: "1", state: "active" }] },
          ],
        },
        {
          title: 'Delete index 1 → "aca"',
          body:
            '`s[:1] + s[2:]` drops the `"b"`: `"aca"`. Reverse it - `"aca"` again.\n\nThis time the string reads the same in both directions.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "t = aca",
              chars: true,
              values: ["a", "c", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "t", value: '"aca"' }, { name: "reversed(t)", value: '"aca"', state: "found" }] },
          ],
        },
        {
          title: "Palindrome → return True",
          body:
            '`is_pal("aca")` is `True`, so the loop returns immediately. Deleting `"c"` instead would give `"aba"` - also a palindrome, but the function already stopped.\n\nFor `s = "abc"` every deletion fails (`"bc"`, `"ac"`, `"ab"`), so that input returns `False`.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 1: "out", 0: "found", 2: "found", 3: "found" },
              caption: 'deleted "b" · kept "aca"',
            },
            { kind: "answer", label: "return", value: "true", sub: 'delete "b" → "aca"' },
          ],
        },
      ],
    },
    {
      id: "longest-palindromic-subsequence",
      name: "Longest palindromic subsequence",
      tagline: "One deletion is enough exactly when the longest palindromic subsequence is at least n − 1.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "dp = n × n table of zeros",
        "for i from n-1 down to 0:",
        "    dp[i][i] = 1",
        "    for j from i+1 to n-1:",
        "        if s[i] == s[j]:",
        "            dp[i][j] = dp[i+1][j-1] + 2",
        "        else:",
        "            dp[i][j] = max(dp[i+1][j], dp[i][j-1])",
        "return dp[0][n-1] >= n - 1",
      ],
      code: `def valid_palindrome(s):
    n = len(s)
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        dp[i][i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]:
                dp[i][j] = dp[i + 1][j - 1] + 2
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1] >= n - 1`,
      steps: [
        {
          title: "Table of zeros, diagonal = 1",
          body:
            "`dp[i][j]` will hold the length of the longest palindromic subsequence of `s[i..j]` - the longest palindrome you can spell by dropping characters.\n\nA single character is always a palindrome of length 1, so the diagonal starts at 1. Rows are filled from the bottom up (`i = n-1 … 0`) so that row `i+1` is ready whenever row `i` needs it.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["1", "·", "·", "·"],
                ["·", "1", "·", "·"],
                ["·", "·", "1", "·"],
                ["·", "·", "·", "1"],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found", "3,3": "found" },
              caption: "dp[i][j] = longest palindromic subsequence of s[i..j]",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
            },
          ],
        },
        {
          title: "Compare s[0] = a with s[1] = b",
          body:
            "Cell `(0, 1)` covers `\"ab\"`. The two ends differ (`'a' != 'b'`), so neither can both be part of one palindrome - the best we can do is whatever the neighbours already achieved.\n\nNeighbour `(1, 1)` is 1, neighbour `(0, 0)` is 1. The max decision comes next.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["1", "·", "·", "·"],
                ["·", "1", "1", "1"],
                ["·", "·", "1", "1"],
                ["·", "·", "·", "1"],
              ],
              states: { "0,0": "visited", "1,1": "visited", "0,1": "active" },
              caption: "s[0] = a ≠ s[1] = b",
            },
            {
              kind: "vars",
              items: [
                { name: "s[0]", value: "a" },
                { name: "s[1]", value: "b" },
                { name: "dp[1][1]", value: "1" },
                { name: "dp[0][0]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "max(1, 1) = 1 → dp[0][1] = 1",
          body:
            "With different ends, `dp[0][1] = max(dp[1][1], dp[0][0]) = max(1, 1) = 1`.\n\nThe best palindrome inside `\"ab\"` has length 1 - drop one of the two letters.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["1", "1", "·", "·"],
                ["·", "1", "1", "1"],
                ["·", "·", "1", "1"],
                ["·", "·", "·", "1"],
              ],
              states: { "0,1": "found" },
              caption: "dp[0][1] = max(1, 1) = 1",
            },
          ],
        },
        {
          title: "s[0] = a == s[2] = a → 1 + 2 = 3",
          body:
            "Cell `(0, 2)` covers `\"abc\"`. The ends match (`'a' == 'a'`), so they can wrap whatever palindrome lives inside `s[1..1]`.\n\n`dp[0][2] = dp[1][1] + 2 = 1 + 2 = 3`, giving `\"aca\"`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["1", "1", "3", "·"],
                ["·", "1", "1", "1"],
                ["·", "·", "1", "1"],
                ["·", "·", "·", "1"],
              ],
              states: { "0,2": "active", "1,1": "visited" },
              caption: "dp[0][2] = dp[1][1] + 2",
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdictText: "dp[1][1] + 2" },
          ],
        },
        {
          title: "s[0] = a == s[3] = a → 1 + 2 = 3",
          body:
            "The full string `\"abca\"`: ends match again, so `dp[0][3] = dp[1][2] + 2`. Cell `(1, 2)` covers `\"bc\"` - different letters, so it took the max of its neighbours and stayed 1.\n\n`1 + 2 = 3`: the longest palindromic subsequence is `\"aca\"` (or `\"aba\"`).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["1", "1", "3", "3"],
                ["·", "1", "1", "1"],
                ["·", "·", "1", "1"],
                ["·", "·", "·", "1"],
              ],
              states: { "0,3": "active", "1,2": "visited" },
              caption: "dp[0][3] = dp[1][2] + 2 = 1 + 2",
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdictText: "dp[1][2] + 2" },
          ],
        },
        {
          title: "3 ≥ 4 − 1 → True",
          body:
            "Deleting at most one character can shorten the string by at most one - so the longest palindromic subsequence must have length at least `n − 1 = 3`. Here it is exactly 3.\n\nThat equivalence is the whole trick: `dp[0][n-1] >= n - 1` is the answer. It costs `O(n²)` time and memory, while the next approach does it in one pass.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "LPS 3 ≥ 3 → one deletion suffices",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["1", "1", "3", "3"],
                ["·", "1", "1", "1"],
                ["·", "·", "1", "1"],
                ["·", "·", "·", "1"],
              ],
              states: { "0,3": "found" },
              caption: "dp[0][3] = 3 matches the answer cell",
            },
            { kind: "answer", label: "return", value: "true", sub: "LPS 3 ≥ n − 1 = 3" },
          ],
        },
      ],
    },
    {
      id: "skip-one-mismatch",
      name: "Skip one mismatch",
      tagline: "Walk inward. At the first mismatch, the only options are deleting the left or the right character - check both.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def is_pal(left, right):",
        "    while left < right:",
        "        if s[left] != s[right]: return False",
        "        left, right = left + 1, right - 1",
        "    return True",
        "",
        "left, right = 0, len(s) - 1",
        "while left < right:",
        "    if s[left] != s[right]:",
        "        return is_pal(left + 1, right) or is_pal(left, right - 1)",
        "    left, right = left + 1, right - 1",
        "return True",
      ],
      code: `def valid_palindrome(s):
    def is_pal(left, right):
        while left < right:
            if s[left] != s[right]:
                return False
            left, right = left + 1, right - 1
        return True

    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return is_pal(left + 1, right) or is_pal(left, right - 1)
        left, right = left + 1, right - 1
    return True`,
      steps: [
        {
          title: "left = 0, right = 3: a vs a",
          body:
            "Two pointers start at the ends. While the characters match, nothing needs deleting - just move both inward: `left = 1`, `right = 2`.\n\nThe small helper `is_pal` below is only used once a mismatch appears.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "found", 3: "found" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 3, tone: "mint" }],
              caption: "a == a → move inward",
            },
            { kind: "vars", items: [{ name: "left", value: "0 → 1" }, { name: "right", value: "3 → 2" }] },
          ],
        },
        {
          title: "left = 1, right = 2: b vs c",
          body:
            "Now `s[1] = 'b'` and `s[2] = 'c'` differ. The outer characters already matched, so any valid answer must delete exactly one of these two.\n\nNothing else can repair the string - that is why only two branches need checking.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "found", 3: "found", 1: "compare", 2: "compare" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 2, tone: "mint" }],
              caption: "b ≠ c → one of them must go",
            },
          ],
        },
        {
          title: 'Option 1: skip b, check "c"',
          body:
            "The first branch is `is_pal(left + 1, right)` - drop `'b'` and check `s[2..2]`, the single character `\"c\"`.\n\nA one-character string has nothing to compare with itself, so the helper's while loop never runs and it returns `True`. The second branch is never evaluated.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s[2..2]",
              chars: true,
              values: ["c"],
              states: { 0: "found" },
              caption: "left = right → trivially a palindrome",
            },
            {
              kind: "hash",
              label: "branches",
              entries: [
                { key: 'is_pal(2, 2) · "c"', value: "True", state: "found" },
                { key: 'is_pal(1, 1) · "b"', value: "not evaluated", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "or stops at True → return True",
          body:
            'Python evaluates `A or B` left to right: since `A` is `True`, the whole expression is `True` and the function returns immediately. Net effect: delete `"b"` and `"aca"` remains a palindrome.\n\nWhy `O(n)`? The main loop moves each pointer once, and the two helper checks touch each remaining character at most once.',
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "What if neither skip works?",
            text: 'For s = "abc": mismatch a vs c at (0, 2). Skipping left checks "bc" (reversed "cb") - no. Skipping right checks "ab" (reversed "ba") - no. Both fail, so the answer is false.',
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a"],
              states: { 0: "found", 1: "out", 2: "found", 3: "found" },
              caption: 'delete "b" → "aca"',
            },
            {
              kind: "vars",
              items: [
                { name: "is_pal(2, 2)", value: "True", state: "found" },
                { name: "or", value: "short-circuits", state: "active" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
