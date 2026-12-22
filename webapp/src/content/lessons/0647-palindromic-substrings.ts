import type { Lesson } from "../../lib/types";

export const palindromicSubstrings: Lesson = {
  question: 647,
  statement:
    "Given a string `s`, return the number of palindromic substrings in it. A substring is a contiguous slice of `s`, and a palindrome reads the same forwards and backwards. Two substrings with the same text at different positions count separately.",
  example: {
    input: 's = "abc"',
    output: "3",
    explanation: 'Every substring of length 1 is a palindrome: "a", "b", "c". No longer substring is one, so the answer is 3.',
  },
  tags: ["String", "Dynamic Programming", "Two Pointers"],
  approaches: [
    {
      id: "every-substring",
      name: "Check every substring",
      tagline: "Enumerate all start/end pairs and compare each slice with its reverse.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "for i in range(n):",
        "    for j in range(i, n):",
        "        sub = s[i:j+1]",
        "        if sub == sub[::-1]:",
        "            count += 1",
        "return count",
      ],
      code: `def count_substrings(s):
    count = 0
    for i in range(len(s)):
        for j in range(i, len(s)):
            sub = s[i:j + 1]
            if sub == sub[::-1]:
                count += 1
    return count`,
      steps: [
        {
          title: "Every start, every end",
          body:
            "A substring is fixed by two indexes: `i` (start) and `j` (end). The most literal count simply tries them all.\n\n`count` starts at 0; at `i = 0, j = 0` the candidate is `s[0:1] = 'a'`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "'a' vs 'a' → count 1",
          body:
            "Take the candidate `'a'` and compare it with its reverse, also `'a'`: equal, so it is a palindrome. `count` becomes 1.\n\nThe comparison is the test - the increment only happens after it succeeds.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "palindrome" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "'ab' vs 'ba' → no",
          body:
            "`j` grows to 1: the candidate is `'ab'`, reversed `'ba'`. They differ at the first character, so nothing is counted.\n\nOnly the end changed - `i` is still 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "'ab'", op: "==", right: "'ba'", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "'abc' vs 'cba' → no",
          body:
            "The last candidate starting at 0 is the whole string: `'abc'` vs `'cba'` - false again.\n\n`j` is exhausted, so `i` advances to 1: every substring now starts at 'b'.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "compare", 1: "muted", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "'abc'", op: "==", right: "'cba'", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "'b' vs 'b' → count 2",
          body:
            "At `i = 1, j = 1` the candidate is `'b'`: a palindrome, so `count = 2`.\n\nSingle characters are always palindromes - that is why the answer can never be smaller than `n`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 1: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "palindrome" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "'bc' vs 'cb' → no",
          body:
            "`j = 2`: `'bc'` reversed is `'cb'` - mismatch, so `count` stays 2.\n\n`i` then moves to 2, the last start.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "'bc'", op: "==", right: "'cb'", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "'c' vs 'c' → count 3",
          body:
            "`i = 2, j = 2`: `'c'` is a palindrome, so `count = 3`. There is no `j = 3`, so the double loop ends.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 2: "found" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 2, to: 2 },
            },
            { kind: "calc", left: "'c'", op: "==", right: "'c'", result: "True", verdict: "match", verdictText: "palindrome" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "All six substrings were checked and three of them are palindromes. Slicing and reversing costs O(n) per candidate, so the total is O(n³).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "six substrings checked · O(n³)" }],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "dp[i][j] remembers whether s[i..j] is a palindrome, built from the inside out.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "n = len(s)",
        "dp = [[False] * n for _ in range(n)]",
        "count = 0",
        "for i in range(n - 1, -1, -1):",
        "    for j in range(i, n):",
        "        if s[i] == s[j] and (j - i <= 1 or dp[i + 1][j - 1]):",
        "            dp[i][j] = True",
        "            count += 1",
        "return count",
      ],
      code: `def count_substrings(s):
    n = len(s)
    dp = [[False] * n for _ in range(n)]
    count = 0
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            if s[i] == s[j] and (j - i <= 1 or dp[i + 1][j - 1]):
                dp[i][j] = True
                count += 1
    return count`,
      steps: [
        {
          title: "dp[i][j] = is s[i..j] a palindrome?",
          body:
            "Instead of re-checking every substring from scratch, remember results in a table. `dp[i][j]` is true exactly when `s[i:j+1]` reads the same both ways.\n\nA cell depends on the cell inside it: strip equal ends from a palindrome and the middle must still be a palindrome. So fill `i` from the bottom up - `dp[i + 1][j - 1]` is ready before `dp[i][j]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["F", "F", "F"],
                ["F", "F", "F"],
                ["F", "F", "F"],
              ],
              caption: "row i = start, column j = end",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "i = 2, j = 2: 'c' == 'c'",
          body:
            "The first cell is the single character `'c'`. Its two ends are the same cell: `'c' == 'c'` is true.\n\nThe gap is `j - i = 0`, at most 1, so there is no middle to check. `dp[2][2] = True` and `count = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'c'", op: "==", right: "'c'", result: "True", verdict: "match", verdictText: "ends equal" },
            { kind: "calc", left: "j − i", op: "=", right: "2 − 2", result: "0", verdictText: "0 ≤ 1 → no middle needed" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["F", "F", "F"],
                ["F", "F", "F"],
                ["F", "F", "T"],
              ],
              states: { "2,2": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 1, j = 1: 'b' == 'b'",
          body:
            "Move one row up: the single `'b'`. Equal characters and gap 0 → `dp[1][1] = True`, `count = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "ends equal" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["F", "F", "F"],
                ["F", "T", "F"],
                ["F", "F", "T"],
              ],
              states: { "1,1": "found", "2,2": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1, j = 2: 'b' vs 'c'",
          body:
            "Now a longer substring, `'bc'`. The ends differ: `'b' != 'c'`, so the `and` short-circuits and the middle cell is never consulted. `dp[1][2]` stays False.\n\nThat is the saving: one mismatch rejects the substring without checking anything inside it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'b'", op: "==", right: "'c'", result: "False" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["F", "F", "F"],
                ["F", "T", "F"],
                ["F", "F", "T"],
              ],
              states: { "1,2": "compare", "1,1": "found", "2,2": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "i = 0, j = 0: 'a' == 'a'",
          body: "Row 0 begins with the single `'a'` - true, gap 0 → `dp[0][0] = True`, `count = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "ends equal" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["T", "F", "F"],
                ["F", "T", "F"],
                ["F", "F", "T"],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 0, j = 1: 'a' vs 'b'",
          body: "`'ab'` has different ends, so it is rejected immediately: `dp[0][1] = False`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["T", "F", "F"],
                ["F", "T", "F"],
                ["F", "F", "T"],
              ],
              states: { "0,1": "compare", "0,0": "found" },
            },
          ],
        },
        {
          title: "i = 0, j = 2: 'a' vs 'c'",
          body:
            "The ends of `'abc'` differ too → `dp[0][2] = False`.\n\nIf they had matched, the decision would fall to `dp[1][1]`, which is True - exactly why row `i + 1` must be filled first.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'a'", op: "==", right: "'c'", result: "False" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["T", "F", "F"],
                ["F", "T", "F"],
                ["F", "F", "T"],
              ],
              states: { "0,2": "compare", "1,1": "found" },
            },
          ],
        },
        {
          title: "Return count = 3",
          body:
            "The table is complete: only the three diagonal cells are True, and each True cell is one palindromic substring.\n\nFilling n² cells with O(1) work each gives O(n²) time - a full dimension better than the brute force.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["T", "F", "F"],
                ["F", "T", "F"],
                ["F", "F", "T"],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "expand-around-center",
      name: "Expand around center",
      tagline: "For every middle - a character or a gap - walk outward while the ends match.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n):",
        "    for l, r in ((i, i), (i, i + 1)):",
        "        while l >= 0 and r < n and s[l] == s[r]:",
        "            count += 1",
        "            l -= 1",
        "            r += 1",
        "return count",
      ],
      code: `def count_substrings(s):
    count = 0
    for i in range(len(s)):
        for l, r in ((i, i), (i, i + 1)):
            while l >= 0 and r < len(s) and s[l] == s[r]:
                count += 1
                l -= 1
                r += 1
    return count`,
      steps: [
        {
          title: "Every palindrome has a center",
          body:
            "Instead of guessing boundaries, grow outward from a middle. A center is either a character (odd length) or the gap between two characters (even length): with n = 3 there are 3 + 2 = 5 centers.\n\nFor each center, `l` and `r` start together and move apart while the characters match. Every successful match is one more palindrome.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Odd center 0: 'a' == 'a'",
          body:
            "The first center is `(0, 0)`. Compare the two ends: `'a' == 'a'` - true, so `count = 1`.\n\nThen expand: `l` becomes -1 and leaves the string, so the while loop stops.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found" },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "one palindrome" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "found" },
                { name: "next l", value: "-1 → stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Even center (0, 1): 'a' vs 'b'",
          body:
            "The gap between 0 and 1 is the next center. `'a'` vs `'b'` - mismatch, so the while loop never runs and `count` stays 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Odd center 1: 'b' == 'b'",
          body:
            "Center on index 1: `'b' == 'b'` → `count = 2`. The window grows to `(0, 2)` - both indexes still inside the string.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 1: "found" },
              pointers: [
                { name: "l", index: 1 },
                { name: "r", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "one palindrome" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2", state: "found" },
                { name: "next", value: "l = 0, r = 2" },
              ],
            },
          ],
        },
        {
          title: "Expand: 'a' vs 'c' → stop",
          body:
            "One ring out from center 1: `s[0] = 'a'` vs `s[2] = 'c'` - false. The while loop stops, so `'aba'` is not a palindrome.\n\nEven though the center itself matched, the next ring did not.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "compare", 1: "found", 2: "compare" },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
              connectors: [{ from: 0, to: 2, label: "a ≠ c", tone: "muted" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'c'", result: "False" },
          ],
        },
        {
          title: "Even center (1, 2): 'b' vs 'c'",
          body: "Mismatch immediately - no even-length palindrome around this gap either.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "l", index: 1 },
                { name: "r", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'c'", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Odd center 2: 'c' == 'c'",
          body:
            "The last character center matches → `count = 3`. Expansion would need `l = -1` and `r = 3`, both outside the string, so it stops.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 2: "found" },
              pointers: [
                { name: "l", index: 2 },
                { name: "r", index: 2, tone: "mint" },
              ],
              window: { from: 2, to: 2 },
            },
            { kind: "calc", left: "'c'", op: "==", right: "'c'", result: "True", verdict: "match", verdictText: "one palindrome" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Even center (2, 3): r out of bounds",
          body:
            "The final center sits after the last character. `r = 3` is not `< len(s) = 3`, so the bounds check fails before any character comparison.\n\nAll 5 centers are done.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 2: "active" },
              pointers: [{ name: "l", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "3" },
                { name: "r < n", value: "False", state: "muted" },
                { name: "count", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Each match counted exactly one palindrome: the 3 single characters. No expansion ever went past one ring, so this string has no longer palindromes.\n\nEach center expands at most n/2 times and there are 2n - 1 centers: O(n²) time, O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(1) space" }],
        },
      ],
    },
    {
      id: "manacher",
      name: "Manacher",
      tagline: "Reuse the radius of a mirrored center so no character pair is ever compared twice.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        't = "^#" + "#".join(s) + "#$"',
        "p = [0] * len(t)",
        "center = right = 0",
        "for i in range(1, len(t) - 1):",
        "    mirror = 2 * center - i",
        "    if i < right: p[i] = min(right - i, p[mirror])",
        "    while t[i + 1 + p[i]] == t[i - 1 - p[i]]:",
        "        p[i] += 1",
        "    if i + p[i] > right: center, right = i, i + p[i]",
        "return sum((radius + 1) // 2 for radius in p)",
      ],
      code: `def count_substrings(s):
    t = "^#" + "#".join(s) + "#$"
    p = [0] * len(t)
    center = right = 0
    for i in range(1, len(t) - 1):
        mirror = 2 * center - i
        if i < right:
            p[i] = min(right - i, p[mirror])
        while t[i + 1 + p[i]] == t[i - 1 - p[i]]:
            p[i] += 1
        if i + p[i] > right:
            center, right = i, i + p[i]
    return sum((radius + 1) // 2 for radius in p)`,
      steps: [
        {
          title: "Preprocess: ^#a#b#c#$",
          body:
            "Insert a `#` between every character and wrap the result with sentinels `^` and `$`. Now every palindrome - odd or even - is centered on one index of `t`, and the sentinels stop expansions without bounds checks.\n\n`p[i]` is the radius at `i`: the number of matching rings around it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "a", "#", "b", "#", "c", "#", "$"],
            },
            {
              kind: "vars",
              items: [
                { name: "center", value: "0" },
                { name: "right", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: mirror = 2·1 − 2 = 0",
          body:
            "At `i = 1` no ring matched (`'a'` vs `'^'`), so `p[1] = 0` and the box became center 1, right 1. For `i = 2` the mirror is `2·center − i = 2·1 − 2 = 0`.\n\nBut `i = 2` is outside the box (`2 < 1` is false), so the mirror radius cannot be trusted: start from 0 and compare manually.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "a", "#", "b", "#", "c", "#", "$"],
              pointers: [
                { name: "mirror", index: 0, tone: "muted" },
                { name: "i", index: 2 },
                { name: "right", index: 1, tone: "muted" },
              ],
            },
            { kind: "calc", left: "2 × 1", op: "−", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "reuse", value: "none (i ≥ right)", state: "muted" }] },
          ],
        },
        {
          title: "i = 2: expand to radius 1",
          body:
            "Compare one ring out: `t[3] = '#'` vs `t[1] = '#'` - match, so `p[2] = 1`. The next ring is `'b'` vs `'^'` - a sentinel mismatch, so expansion stops.\n\n`i + p[i] = 3` is beyond the old right edge 1, so the box becomes center 2, right 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "a", "#", "b", "#", "c", "#", "$"],
              states: { 1: "visited", 2: "active", 3: "visited" },
              connectors: [{ from: 3, to: 1, label: "# = #", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "p[2]", value: "1", state: "found" },
                { name: "center", value: "2" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 4: mirror = 2·2 − 4 = 0",
          body:
            "Compute the mirror again: `2·2 − 4 = 0`. Once more `i = 4` is outside the box (`4 < 3` is false), so no radius is reused.\n\nThis keeps happening because every palindrome so far has radius 1 - the right edge is always just one step ahead.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "a", "#", "b", "#", "c", "#", "$"],
              pointers: [
                { name: "mirror", index: 0, tone: "muted" },
                { name: "i", index: 4 },
                { name: "right", index: 3, tone: "muted" },
              ],
            },
            { kind: "calc", left: "2 × 2", op: "−", right: "4", result: "0" },
            { kind: "vars", items: [{ name: "reuse", value: "none (i ≥ right)", state: "muted" }] },
          ],
        },
        {
          title: "i = 4: expand to radius 1",
          body:
            "`t[5] = '#'` vs `t[3] = '#'` matches → `p[4] = 1`. The next comparison `'c'` vs `'a'` fails.\n\nBox: center 4, right 5.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "a", "#", "b", "#", "c", "#", "$"],
              states: { 3: "visited", 4: "active", 5: "visited" },
              connectors: [{ from: 5, to: 3, label: "# = #", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "p[4]", value: "1", state: "found" },
                { name: "center", value: "4" },
                { name: "right", value: "5" },
              ],
            },
          ],
        },
        {
          title: "i = 6: expand to radius 1",
          body:
            "The mirror would be `2·4 − 6 = 2`, but `6 < 5` is false → no reuse. Expand: `t[7] = '#'` vs `t[5] = '#'` → `p[6] = 1`; then `'$'` vs `'b'` stops.\n\nBox: center 6, right 7.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "a", "#", "b", "#", "c", "#", "$"],
              states: { 5: "visited", 6: "active", 7: "visited" },
              pointers: [
                { name: "mirror", index: 2, tone: "muted" },
                { name: "i", index: 6 },
              ],
              connectors: [{ from: 7, to: 5, label: "# = #", tone: "mint" }],
            },
            { kind: "calc", left: "2 × 4", op: "−", right: "6", result: "2" },
            { kind: "vars", items: [{ name: "p[6]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "The '#' centers between letters get 0",
          body:
            "Take `i = 3`: `t[4] = 'b'` vs `t[2] = 'a'` - mismatch, so `p[3] = 0`. The same happens at `i = 5` (`'c'` vs `'b'`) and `i = 7` (`'$'` vs `'c'`).\n\nA zero radius means this center contributes no palindrome longer than nothing.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["^", "#", "a", "#", "b", "#", "c", "#", "$"],
              states: { 2: "compare", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'a'", result: "False" },
          ],
        },
        {
          title: "Convert radii into a count",
          body:
            "The finished radii are `[0, 0, 1, 0, 1, 0, 1, 0, 0]`. A center with radius `r` holds `(r + 1) // 2` palindromes: radius 1 → 1, radius 3 → 2 (a single character and the longer palindrome around it).\n\nSumming: 1 + 1 + 1 = 3.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "bars",
              label: "p (radius at each index of t)",
              values: [0, 0, 1, 0, 1, 0, 1, 0, 0],
              states: { 2: "found", 4: "found", 6: "found" },
            },
            { kind: "calc", left: "(1 + 1)", op: "//", right: "2", result: "1", verdictText: "each radius-1 center counts once" },
            { kind: "vars", items: [{ name: "total", value: "1 + 1 + 1 = 3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Reuse is what makes this linear: every time `i < right`, the radius starts from the mirrored value instead of 0, and the right edge only ever moves forward - so all expansions together cost O(n).",
          pseudoLine: 10,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
