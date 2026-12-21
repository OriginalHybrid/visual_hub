import type { Lesson } from "../../lib/types";

export const regularExpressionMatching: Lesson = {
  question: 10,
  statement:
    "Given an input string `s` and a pattern `p`, return `true` if `p` matches all of `s`. The pattern supports `.` (any single character) and `*` (zero or more of the preceding element), and the match must cover the entire string - not just a substring.",
  example: {
    input: 's = "aab", p = "c*a*b"',
    output: "true",
    explanation: 'c* matches "", a* matches "aa" and b matches "b".',
  },
  tags: ["String", "Dynamic Programming", "Recursion"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try x* as zero copies first, then one more copy, and let the branches fail honestly.",
      time: "O(2^(m+n))",
      space: "O(m + n)",
      pseudocode: [
        "def match(i, j):",
        "    if j == len(p): return i == len(s)",
        "    first = i < len(s) and p[j] in (s[i], '.')",
        "    if j + 1 < len(p) and p[j + 1] == '*':",
        "        if match(i, j + 2): return True        # 0 copies",
        "        return first and match(i + 1, j)       # 1+ copies",
        "    return first and match(i + 1, j + 1)",
      ],
      code: `def is_match(s, p):
    def match(i, j):
        if j == len(p):
            return i == len(s)
        first = i < len(s) and p[j] in (s[i], '.')
        if j + 1 < len(p) and p[j + 1] == '*':
            if match(i, j + 2):            # 0 copies of p[j]
                return True
            return first and match(i + 1, j)   # 1+ copies
        return first and match(i + 1, j + 1)
    return match(0, 0)`,
      steps: [
        {
          title: "Compute first at (0, 0)",
          body:
            "`match(i, j)` asks whether `s[i:]` matches `p[j:]`. Before choosing a branch, line 5 computes `first`: can the current pattern character consume the current string character?\n\n`p[0] = 'c'` versus `s[0] = 'a'` - no. But that does not end the call: the next pattern character could still be `*`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["c", "*", "a", "*", "b"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", label: "first = p[j] matches s[i]?", left: "'c'", op: "==", right: "'a'", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "match(0, 0)", args: "i = 0 · j = 0", state: "active" }],
            },
          ],
        },
        {
          title: "p[1] is * → try 0 copies",
          body:
            "The next pattern character is `*`, so `c*` may repeat `c` any number of times - including zero. Line 7 first explores the world where `c*` disappears entirely: `match(0, 2)`.\n\nThe skipped `c*` is greyed out; `j` jumps two cells right.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["c", "*", "a", "*", "b"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
              caption: "zero copies of 'c' - j moves past 'c*'",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(0, 2)", args: "i = 0 · j = 2", state: "active" },
                { name: "match(0, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (0, 2): 'a' matches 'a'",
          body:
            "Now the pattern is `a*b`. `p[2] = 'a'` and `s[0] = 'a'`, so `first` is True. The next pattern character is `*` again, so this `a*` gets the same two-way choice.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["c", "*", "a", "*", "b"],
              states: { 0: "out", 1: "out", 2: "active", 3: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", label: "first = p[j] matches s[i]?", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "same character" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(0, 2)", args: "i = 0 · j = 2", state: "active" },
                { name: "match(0, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "0 copies: match(0, 4) fails",
          body:
            "Try `a*` as empty: `match(0, 4)`. There the pattern is just `b`, and `s[0] = 'a'` is not `b`, so `first` is False and the call returns False.\n\nThis failure is information: the stack pops it and the caller tries its next option.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["c", "*", "a", "*", "b"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "calc", label: "first = p[j] matches s[i]?", left: "'b'", op: "==", right: "'a'", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(0, 4)", args: "returns False", state: "returning" },
                { name: "match(0, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at (0, 2): 1 copy",
          body:
            "The empty choice failed. Line 9 now consumes one `a` but keeps the same `a*` pattern: `match(1, 2)` - `i` advances, `j` stays put.\n\nThis is the key difference from a plain character match: a star can be re-entered after consuming.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["c", "*", "a", "*", "b"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
              caption: "'a*' stays - only i advances",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(1, 2)", args: "i = 1 · j = 2", state: "active" },
                { name: "match(0, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (1, 2): 'a' matches again",
          body:
            "`s[1] = 'a'` and `p[2] = 'a'` → `first` is True again. Same star branch: first try zero copies, then one.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["c", "*", "a", "*", "b"],
              states: { 0: "out", 1: "out", 2: "active", 3: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", label: "first = p[j] matches s[i]?", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "same character" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(1, 2)", args: "i = 1 · j = 2", state: "active" },
                { name: "match(0, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "0 copies: match(1, 4) fails",
          body:
            "`match(1, 4)` faces pattern `b` with string `ab` left. `p[4] = 'b'` versus `s[1] = 'a'` - no match, so it returns False.\n\nOne more branch dies, and the `a*` at `j = 2` tries yet another copy.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["c", "*", "a", "*", "b"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "calc", label: "first = p[j] matches s[i]?", left: "'b'", op: "==", right: "'a'", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(1, 4)", args: "returns False", state: "returning" },
                { name: "match(1, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at (1, 2): 1 copy → (2, 2)",
          body:
            "Consume one more `a`: `match(2, 2)`. Now `s[2:] = 'b'` faces `a*b`. Two `a` characters have been eaten by the same `a*`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["c", "*", "a", "*", "b"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(2, 2)", args: "i = 2 · j = 2", state: "active" },
                { name: "match(1, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (2, 2): 'b' vs 'a' → first False",
          body:
            "`s[2] = 'b'` cannot be consumed by `p[2] = 'a'`, so `first` is False. The star branch still tries zero copies - one copy is impossible.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["c", "*", "a", "*", "b"],
              states: { 0: "out", 1: "out", 2: "active", 3: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", label: "first = p[j] matches s[i]?", left: "'a'", op: "==", right: "'b'", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(2, 2)", args: "i = 2 · j = 2", state: "active" },
                { name: "match(1, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "match(2, 4): 'b' == 'b' → (3, 5)",
          body:
            "Zero copies pushes to `(2, 4)`, where the pattern is the plain `b`. This time `first` is True and there is no `*`, so line 10 consumes both characters: `match(3, 5)`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["c", "*", "a", "*", "b"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "calc", label: "first = p[j] matches s[i]?", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "consume both characters" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(3, 5)", args: "i = 3 · j = 5", state: "active" },
                { name: "match(2, 4)", args: "waiting on the call", state: "waiting" },
                { name: "match(2, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(1, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case → True propagates up",
          body:
            "At `(3, 5)` both pointers are at the end: `j == len(p)` and `i == len(s)`, so the base case returns True.\n\nEvery waiting frame was blocked only on this call, so True unwinds the whole stack - the answer is True.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["c", "*", "a", "*", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3", state: "found" },
                { name: "len(s)", value: "3", state: "found" },
                { name: "j", value: "5", state: "found" },
                { name: "len(p)", value: "5", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [
                { name: "match(3, 5)", args: "i == len(s) → True", state: "returning" },
                { name: "match(2, 4)", args: "True", state: "returning" },
                { name: "match(2, 2)", args: "True", state: "returning" },
                { name: "match(1, 2)", args: "True", state: "returning" },
                { name: "match(0, 2)", args: "True", state: "returning" },
                { name: "match(0, 0)", args: "True", state: "returning" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "s = 'aab' matches p = 'c*a*b'" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "Fill a table where dp[i][j] answers: does s[:i] match p[:j]?",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "m, n = len(s), len(p)",
        "dp = (m + 1) × (n + 1) table, all False",
        "dp[0][0] = True",
        "for j in 2..n:                  # s is empty",
        "    if p[j - 1] == '*': dp[0][j] = dp[0][j - 2]",
        "for i in 1..m:",
        "    for j in 1..n:",
        "        if p[j - 1] != '*':",
        "            dp[i][j] = dp[i-1][j-1] and (s[i-1] == p[j-1] or p[j-1] == '.')",
        "        else:",
        "            dp[i][j] = dp[i][j-2] or (dp[i-1][j] and (s[i-1] == p[j-2] or p[j-2] == '.'))",
        "return dp[m][n]",
      ],
      code: `def is_match(s, p):
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True
    for j in range(2, n + 1):
        if p[j - 1] == '*':
            dp[0][j] = dp[0][j - 2]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if p[j - 1] != '*':
                dp[i][j] = dp[i - 1][j - 1] and (s[i - 1] == p[j - 1] or p[j - 1] == '.')
            else:
                dp[i][j] = dp[i][j - 2] or (dp[i - 1][j] and (s[i - 1] == p[j - 2] or p[j - 2] == '.'))
    return dp[m][n]`,
      steps: [
        {
          title: "A table of prefixes",
          body:
            "`dp[i][j]` will answer one precise question: does the first `i` characters of `s` match the first `j` characters of `p`? Every cell is independent of the recursion tree - it is computed once from its neighbours.\n\nRows are prefixes of `s` (empty, `a`, `aa`, `aab`), columns are prefixes of `p` (empty, `c`, `c*`, ...).",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
                ["∅", "·", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·"],
                ["aa", "·", "·", "·", "·", "·", "·"],
                ["aab", "·", "·", "·", "·", "·", "·"],
              ],
              caption: "dp[3][5] (bottom right) will be the final answer",
            },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "n", value: "5" }] },
          ],
        },
        {
          title: "Base: empty matches empty",
          body:
            "`dp[0][0] = True`: the empty string matches the empty pattern. This single seed is what all the other cells grow from.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
                ["∅", "T", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·"],
                ["aa", "·", "·", "·", "·", "·", "·"],
                ["aab", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found" },
              caption: "the only free lunch",
            },
          ],
        },
        {
          title: "Row ∅: 'c*' matches empty",
          body:
            "With `s` empty, only `x*` patterns can match - by taking zero copies. At `j = 2`, `p[1] = '*'`, so `dp[0][2]` copies `dp[0][0] = T`.\n\nThe cell `dp[0][1]` stays False: a lone `c` cannot match nothing.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
                ["∅", "T", "F", "T", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·", "·"],
                ["aa", "·", "·", "·", "·", "·", "·"],
                ["aab", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found", "1,3": "active", "1,2": "muted" },
              caption: "row 0 completed so far",
            },
            { kind: "calc", label: "j = 2 · p[1] = '*'", left: "dp[0][2]", op: "←", right: "dp[0][0]", result: "T" },
          ],
        },
        {
          title: "Row ∅: 'a*' matches empty too",
          body:
            "At `j = 4`, `p[3] = '*'`, so `dp[0][4]` copies `dp[0][2] = T`. The whole first row is now `T F T F T F`.\n\nRead it as: the empty string matches `\"\"`, `c*`, `c*a*` - and nothing else.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
                ["∅", "T", "F", "T", "F", "T", "F"],
                ["a", "·", "·", "·", "·", "·", "·"],
                ["aa", "·", "·", "·", "·", "·", "·"],
                ["aab", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found", "1,3": "found", "1,5": "found" },
            },
            { kind: "calc", label: "j = 4 · p[3] = '*'", left: "dp[0][4]", op: "←", right: "dp[0][2]", result: "T" },
          ],
        },
        {
          title: "dp[1][1]: 'a' vs 'c'",
          body:
            "Now `i = 1, j = 1`: `p[0] = 'c'` is a normal character. The cell is True only if the previous diagonal cell matched **and** the two characters agree.\n\n`dp[0][0] = T`, but `'a' == 'c'` is False, so `T and F = F`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
                ["∅", "T", "F", "T", "F", "T", "F"],
                ["a", "F", "F", "·", "·", "·", "·"],
                ["aa", "·", "·", "·", "·", "·", "·"],
                ["aab", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "2,2": "active", "1,1": "compare" },
            },
            { kind: "calc", label: "dp[1][1]", left: "dp[0][0] and ('a' == 'c')", op: "=", right: "T and F", result: "F" },
          ],
        },
        {
          title: "dp[1][2]: 'c*' matches nothing",
          body:
            "`p[1] = '*'` gives two choices: drop `c*` (look at `dp[1][0]`), or use one `c` on top of `dp[0][2]`.\n\n`dp[1][0]` is False, and `'a' == 'c'` is False again, so `F or (T and F) = F`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
                ["∅", "T", "F", "T", "F", "T", "F"],
                ["a", "F", "F", "F", "·", "·", "·"],
                ["aa", "·", "·", "·", "·", "·", "·"],
                ["aab", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "2,3": "active", "2,1": "compare", "1,3": "compare" },
            },
            { kind: "calc", label: "dp[1][2]", left: "dp[1][0] or (dp[0][2] and 'a' == 'c')", op: "=", right: "F or (T and F)", result: "F" },
          ],
        },
        {
          title: "dp[1][3]: 'a' matches 'a'",
          body:
            "`p[2] = 'a'` is a normal character. The diagonal `dp[0][2] = T` says `c*` matched empty against the empty prefix, and `s[0] = 'a'` equals `p[2] = 'a'`.\n\n`T and T = T` - the first True cell below the top row.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
                ["∅", "T", "F", "T", "F", "T", "F"],
                ["a", "F", "F", "F", "T", "·", "·"],
                ["aa", "·", "·", "·", "·", "·", "·"],
                ["aab", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "2,4": "active", "1,3": "compare" },
            },
            { kind: "calc", label: "dp[1][3]", left: "dp[0][2] and ('a' == 'a')", op: "=", right: "T and T", result: "T", verdict: "match", verdictText: "cell becomes True" },
          ],
        },
        {
          title: "dp[1][4]: 'a*' takes one 'a'",
          body:
            "`p[3] = '*'`. Drop it: `dp[1][2] = F`. Or use one more `a` on top of the row above: `dp[0][4] = T` and `'a' == 'a'`.\n\n`F or (T and T) = T`. The star can also **reuse** itself - that is exactly what `dp[i-1][j]` encodes.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
                ["∅", "T", "F", "T", "F", "T", "F"],
                ["a", "F", "F", "F", "T", "T", "·"],
                ["aa", "·", "·", "·", "·", "·", "·"],
                ["aab", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "2,5": "active", "2,3": "compare", "1,5": "compare" },
            },
            { kind: "calc", label: "dp[1][4]", left: "dp[1][2] or (dp[0][4] and 'a' == 'a')", op: "=", right: "F or (T and T)", result: "T" },
          ],
        },
        {
          title: "dp[2][4]: the star eats a second 'a'",
          body:
            "Row `aa`, column `c*a*`. Dropping the star uses `dp[2][2] = F`; reusing it uses `dp[1][4] = T` (the cell above - `a*` already matched one `a`) plus `'a' == 'a'`.\n\n`F or (T and T) = T`. This is the star repeating across rows.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
                ["∅", "T", "F", "T", "F", "T", "F"],
                ["a", "F", "F", "F", "T", "T", "F"],
                ["aa", "F", "F", "F", "F", "T", "·"],
                ["aab", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "3,5": "active", "3,3": "compare", "2,5": "compare" },
            },
            { kind: "calc", label: "dp[2][4]", left: "dp[2][2] or (dp[1][4] and 'a' == 'a')", op: "=", right: "F or (T and T)", result: "T" },
          ],
        },
        {
          title: "dp[3][5]: 'b' closes the match",
          body:
            "The last cell: `p[4] = 'b'` is a normal character, so look diagonally at `dp[2][4] = T` and compare `s[2] = 'b'` with `p[4] = 'b'`.\n\n`T and T = T` - the bottom-right cell is the answer to the whole problem.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
                ["∅", "T", "F", "T", "F", "T", "F"],
                ["a", "F", "F", "F", "T", "T", "F"],
                ["aa", "F", "F", "F", "F", "T", "F"],
                ["aab", "F", "F", "F", "F", "F", "T"],
              ],
              states: { "4,6": "active", "3,5": "compare" },
            },
            { kind: "calc", label: "dp[3][5]", left: "dp[2][4] and ('b' == 'b')", op: "=", right: "T and T", result: "T", verdict: "match", verdictText: "the full string matches the full pattern" },
            { kind: "answer", label: "return", value: "True", sub: "dp[3][5]" },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row DP",
      tagline: "Keep only one row of the table and overwrite it in place - O(n) memory.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "dp = [False] * (n + 1)",
        "dp[0] = True",
        "for j in 2..n:",
        "    if p[j - 1] == '*': dp[j] = dp[j - 2]",
        "for i in 1..m:",
        "    diag = dp[0]                  # dp[i-1][j-1]",
        "    dp[0] = False",
        "    for j in 1..n:",
        "        old = dp[j]               # dp[i-1][j]",
        "        if p[j - 1] != '*':",
        "            dp[j] = diag and (s[i-1] == p[j-1] or p[j-1] == '.')",
        "        else:",
        "            dp[j] = dp[j - 2] or (old and (s[i-1] == p[j-2] or p[j-2] == '.'))",
        "        diag = old",
        "return dp[n]",
      ],
      code: `def is_match(s, p):
    m, n = len(s), len(p)
    dp = [False] * (n + 1)
    dp[0] = True
    for j in range(2, n + 1):
        if p[j - 1] == '*':
            dp[j] = dp[j - 2]
    for i in range(1, m + 1):
        diag = dp[0]
        dp[0] = False
        for j in range(1, n + 1):
            old = dp[j]
            if p[j - 1] != '*':
                dp[j] = diag and (s[i - 1] == p[j - 1] or p[j - 1] == '.')
            else:
                dp[j] = dp[j - 2] or (old and (s[i - 1] == p[j - 2] or p[j - 2] == '.'))
            diag = old
    return dp[n]`,
      steps: [
        {
          title: "Base row, one array",
          body:
            "The DP recurrence only ever looks **one row up**, so the whole table is unnecessary: `dp[j]` holds the current row and the previous row is overwritten as we go.\n\nAfter the same base loop as before, `dp = T F T F T F` - exactly row 0 of the table.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "T", "F", "T", "F"],
              indexLabels: ["∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
              states: { 0: "found", 2: "found", 4: "found" },
              caption: "index j = pattern prefix, value = does s[:0] match p[:j]",
            },
          ],
        },
        {
          title: "Start row i = 1",
          body:
            "Before overwriting anything, `diag = dp[0] = T` saves the cell above-left. Then `dp[0] = False` - a non-empty string never matches the empty pattern.\n\nAs the row is filled, `diag` will keep sliding to hold `dp[i-1][j-1]` and `old` will hold `dp[i-1][j]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "F", "T", "F", "T", "F"],
              indexLabels: ["∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
              states: { 0: "active" },
              caption: "dp[0] cleared for row 'a'",
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "diag", value: "T", state: "active" }] },
          ],
        },
        {
          title: "j = 4: read old = dp[4] = T",
          body:
            "`dp[4]` still holds the value from the row above (`a*` matched one `a` at `i = 0`). Line 12 copies it into `old` **before** the cell is overwritten.\n\nMeanwhile `diag` holds `dp[0][3] = F`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "F", "F", "T", "T", "F"],
              indexLabels: ["∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
              states: { 4: "compare", 2: "compare" },
              caption: "dp[2] was already overwritten for this row; dp[4] is still from the row above",
            },
            { kind: "vars", items: [{ name: "old", value: "T", state: "active" }, { name: "diag", value: "F" }] },
          ],
        },
        {
          title: "dp[4] = F or (T and T) = T",
          body:
            "`p[3] = '*'`, so `dp[4] = dp[2] or (old and 'a' == 'a')` = `F or (T and T)` = T.\n\nFinally `diag` becomes `old = T`, ready for `j = 5`. One array, two saved scalars - the entire table is gone.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "F", "F", "T", "T", "F"],
              indexLabels: ["∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
              states: { 4: "active", 2: "compare" },
            },
            { kind: "calc", label: "dp[4]", left: "dp[2] or (old and 'a' == 'a')", op: "=", right: "F or (T and T)", result: "T" },
            { kind: "vars", items: [{ name: "diag ← old", value: "T", state: "found" }] },
          ],
        },
        {
          title: "Row 'a' done - same as the table",
          body:
            "After `j = 5`, the array is `F F F T T F`, which is exactly row `a` of the 2D table. The rolling version computes the same values, just without the history.\n\nBoth `old` and `diag` were consumed in order, so no cell was read after being overwritten.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dp (row i = 1)",
              values: ["F", "F", "F", "T", "T", "F"],
              indexLabels: ["∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
              states: { 3: "found", 4: "found" },
              caption: "matches row 'a' of the DP table",
            },
          ],
        },
        {
          title: "i = 2, j = 4: star repeats",
          body:
            "Second string character `a`. At `j = 4`, `old = dp[4] = T` (from row `a`), and `dp[2] = F`. Compute `F or (T and 'a' == 'a') = T`.\n\nThis is the same star-reuse cell as in the table, now overwriting in place.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "F", "F", "F", "T", "F"],
              indexLabels: ["∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
              states: { 4: "active", 2: "compare" },
            },
            { kind: "calc", label: "dp[4]", left: "dp[2] or (old and 'a' == 'a')", op: "=", right: "F or (T and T)", result: "T" },
          ],
        },
        {
          title: "i = 3, j = 5: 'b' closes it",
          body:
            "Last row, last column. `p[4] = 'b'` is a normal character: `dp[5] = diag and ('b' == 'b')`, and `diag` currently holds `dp[2][4] = T`.\n\n`T and T = T`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["F", "F", "F", "F", "F", "F"],
              indexLabels: ["∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
              states: { 5: "active" },
              caption: "before the update: dp[5] is still the row above",
            },
            { kind: "calc", label: "dp[5]", left: "diag and ('b' == 'b')", op: "=", right: "T and T", result: "T", verdict: "match", verdictText: "full match" },
          ],
        },
        {
          title: "Return dp[5] = True",
          body:
            "The loop ends and `dp[n]` is the answer: True. Same O(m · n) time as the table, but only O(n) memory - this is the version to quote in an interview.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "dp (final row)",
              values: ["F", "F", "F", "F", "F", "T"],
              indexLabels: ["∅", "c", "c*", "c*a", "c*a*", "c*a*b"],
              states: { 5: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "O(m · n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
