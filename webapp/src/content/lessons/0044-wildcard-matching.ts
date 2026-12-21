import type { Lesson } from "../../lib/types";

export const wildcardMatching: Lesson = {
  question: 44,
  statement:
    "Given an input string `s` and a pattern `p`, return `true` if `p` matches the whole of `s`. The pattern supports `?` (any single character) and `*` (any sequence of characters, including empty), and the match must cover the entire string - not just a substring.",
  example: {
    input: 's = "adceb", p = "*a*b"',
    output: "true",
    explanation: 'The first * matches "", a matches "a", the second * matches "dce", and b matches "b".',
  },
  tags: ["String", "Dynamic Programming", "Greedy", "Recursion"],
  approaches: [
    {
      id: "memo-recursion",
      name: "Recursion + memo",
      tagline: "Ask match(i, j): can s[i:] match p[j:]? A star tries zero copies first, then one more.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "mem = {}",
        "def match(i, j):",
        "    if j == len(p): return i == len(s)",
        "    if (i, j) in mem: return mem[(i, j)]",
        "    if p[j] == '*':",
        "        ok = match(i, j + 1) or (i < len(s) and match(i + 1, j))",
        "    elif i < len(s) and p[j] in (s[i], '?'):",
        "        ok = match(i + 1, j + 1)",
        "    else:",
        "        ok = False",
        "    mem[(i, j)] = ok",
        "    return ok",
        "return match(0, 0)",
      ],
      code: `def is_match(s, p):
    mem = {}
    def match(i, j):
        if j == len(p):
            return i == len(s)
        if (i, j) in mem:
            return mem[(i, j)]
        if p[j] == '*':
            ok = match(i, j + 1) or (i < len(s) and match(i + 1, j))
        elif i < len(s) and p[j] in (s[i], '?'):
            ok = match(i + 1, j + 1)
        else:
            ok = False
        mem[(i, j)] = ok
        return ok
    return match(0, 0)`,
      steps: [
        {
          title: "match(0, 0): a star first",
          body:
            "`match(i, j)` asks one question: can `s[i:]` match `p[j:]`? At the root both pointers sit at 0, and `p[0] = '*'`.\n\nA star never compares characters - it only decides **how much of `s` to swallow**: zero copies (move `j` on) or one more copy (move `i` on). We always try zero copies first.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "match(0, 0)", args: "i = 0 · j = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Zero copies: match(0, 1)",
          body:
            "The first branch moves `j` past the star and keeps `i` where it is: `match(0, 1)`. The star cell is greyed out because for now it stands for the empty string.\n\nNothing has been consumed from `s` yet.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
              caption: "the star stands for the empty string",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(0, 1)", args: "i = 0 · j = 1", state: "active" },
                { name: "match(0, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Compute 'a' vs 'a'",
          body:
            "Now `p[1] = 'a'` faces `s[0] = 'a'`. Before any branch is chosen, line 10 runs the character test: is the pattern character equal to the string character, or is it `?`?\n\nHere `'a' == 'a'`, so the test is True.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", label: "p[j] matches s[i]?", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "same character" },
          ],
        },
        {
          title: "Match → march to (1, 2)",
          body:
            "Because the characters agree, both pointers advance: `match(1, 2)`. One character of `s` and one of `p` are now behind us.\n\nAt `(1, 2)` the remaining pattern is `*b` - another star.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(1, 2)", args: "i = 1 · j = 2", state: "active" },
                { name: "match(0, 1)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The second star: zero copies",
          body:
            "Same rule as before. `p[2] = '*'` first tries to match nothing, so we call `match(1, 3)` where the pattern is just `b`.\n\nIf that fails, the star gets to swallow characters one at a time.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 1: "visited", 2: "out", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(1, 3)", args: "i = 1 · j = 3", state: "active" },
                { name: "match(1, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 1)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Compute 'b' vs 'd'",
          body:
            "`p[3] = 'b'` against `s[1] = 'd'`: not equal, and not `?`, so the test is False.\n\nWith no star at `j`, this call can only return False - which sends control back to the waiting star frame at `(1, 2)`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 1: "visited", 3: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", label: "p[j] matches s[i]?", left: "'b'", op: "==", right: "'d'", result: "False" },
          ],
        },
        {
          title: "Star swallows 'd': match(2, 2)",
          body:
            "The zero-copy branch died, so the star takes its second option: consume one character but stay on the same star - `match(i + 1, j)` = `match(2, 2)`.\n\nThe `d` is now covered by the star, and the pattern pointer is back at the `*`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "visited", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(2, 2)", args: "i = 2 · j = 2", state: "active" },
                { name: "match(1, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(0, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Compute 'b' vs 'c'",
          body:
            "Inside `(2, 2)` the star again tries zero copies first: `match(2, 3)`. This time `p[3] = 'b'` faces `s[2] = 'c'` - another mismatch.\n\nSo the star at `(2, 2)` will be forced to consume one more character.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 1: "muted", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 1: "visited", 2: "muted", 3: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", label: "p[j] matches s[i]?", left: "'b'", op: "==", right: "'c'", result: "False" },
          ],
        },
        {
          title: "Star swallows 'c': match(3, 2)",
          body:
            "Backtrack once more: the star at `j = 2` now covers `s[1..2]`, and we retry with `i = 3`. Zero copies will land on `(3, 3)`, where `b` meets `s[3] = 'e'`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "visited", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(3, 2)", args: "i = 3 · j = 2", state: "active" },
                { name: "match(2, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(1, 2)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Compute 'b' vs 'e'",
          body:
            "Zero copies at `(3, 2)` gives `(3, 3)`: `p[3] = 'b'` against `s[3] = 'e'` - False again.\n\nEvery zero-copy attempt fails, so the star keeps extending itself.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 2: "muted", 3: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", label: "p[j] matches s[i]?", left: "'b'", op: "==", right: "'e'", result: "False" },
          ],
        },
        {
          title: "Star swallows 'e': match(4, 2)",
          body:
            "One more extension: the star now covers `dce`, and we retry at `(4, 2)`. Zero copies goes to `(4, 3)`, where the pattern's `b` finally meets `s[4] = 'b'`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "visited", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(4, 2)", args: "i = 4 · j = 2", state: "active" },
                { name: "match(3, 2)", args: "waiting on the call", state: "waiting" },
                { name: "match(2, 2)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "'b' matches 'b' → base case True",
          body:
            "At `(4, 3)`: `'b' == 'b'` is True, so we advance to `match(5, 4)`. There `j == len(p)`, and since `i == len(s)` too, the base case returns True.\n\nEvery waiting star frame was blocked only on that result, so True unwinds the whole stack. Memoization stores each `(i, j)` once - no state is ever solved twice.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", label: "final character", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "both pointers reach the end" },
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [
                { name: "match(5, 4)", args: "j == len(p), i == len(s) → True", state: "returning" },
                { name: "match(4, 3)", args: "True", state: "returning" },
                { name: "match(4, 2)", args: "True", state: "returning" },
                { name: "match(3, 2)", args: "True", state: "returning" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "s = 'adceb' matches p = '*a*b'" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "Fill a table where dp[i][j] answers: does s[:i] match p[:j]? A star reuses its left or upper neighbour.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "dp = (m + 1) × (n + 1) table of False",
        "dp[0][0] = True",
        "for j in 1..n:                        # s is empty",
        "    if p[j - 1] == '*': dp[0][j] = dp[0][j - 1]",
        "for i in 1..m:",
        "    for j in 1..n:",
        "        if p[j - 1] != '*':",
        "            dp[i][j] = dp[i-1][j-1] and (s[i-1] == p[j-1] or p[j-1] == '?')",
        "        else:",
        "            dp[i][j] = dp[i][j-1] or dp[i-1][j]",
        "return dp[m][n]",
      ],
      code: `def is_match(s, p):
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True
    for j in range(1, n + 1):
        if p[j - 1] == '*':
            dp[0][j] = dp[0][j - 1]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if p[j - 1] != '*':
                dp[i][j] = dp[i - 1][j - 1] and (s[i - 1] == p[j - 1] or p[j - 1] == '?')
            else:
                dp[i][j] = dp[i][j - 1] or dp[i - 1][j]
    return dp[m][n]`,
      steps: [
        {
          title: "A table of prefixes",
          body:
            "`dp[i][j]` answers: do the first `i` characters of `s` match the first `j` characters of `p`? Each cell is computed once from its neighbours - no call tree at all.\n\nRows are prefixes of `s` (empty, `a`, `ad`, ...), columns are prefixes of `p` (empty, `*`, `*a`, ...).",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "*", "*a", "*a*", "*a*b"],
                ["∅", "·", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·"],
                ["ad", "·", "·", "·", "·", "·"],
                ["adc", "·", "·", "·", "·", "·"],
                ["adce", "·", "·", "·", "·", "·"],
                ["adceb", "·", "·", "·", "·", "·"],
              ],
              caption: "dp[5][4] (bottom right) will be the final answer",
            },
            { kind: "vars", items: [{ name: "m", value: "5" }, { name: "n", value: "4" }] },
          ],
        },
        {
          title: "Base: empty matches empty",
          body:
            "`dp[0][0] = True` - the empty string matches the empty pattern. Every other cell grows out of this single seed.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "*", "*a", "*a*", "*a*b"],
                ["∅", "T", "·", "·", "·", "·"],
                ["a", "·", "·", "·", "·", "·"],
                ["ad", "·", "·", "·", "·", "·"],
                ["adc", "·", "·", "·", "·", "·"],
                ["adce", "·", "·", "·", "·", "·"],
                ["adceb", "·", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found" },
              caption: "the only free lunch",
            },
          ],
        },
        {
          title: "Row ∅: only stars survive",
          body:
            "With `s` empty, a pattern prefix can only match if it is all stars. At `j = 1`, `p[0] = '*'`, so `dp[0][1]` copies `dp[0][0] = T`.\n\nThen `p[1] = 'a'` is a real character - `dp[0][2] = F` - and since `dp[0][2]` is False, the next star copies False too. The row is `T T F F F`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "*", "*a", "*a*", "*a*b"],
                ["∅", "T", "T", "F", "F", "F"],
                ["a", "·", "·", "·", "·", "·"],
                ["ad", "·", "·", "·", "·", "·"],
                ["adc", "·", "·", "·", "·", "·"],
                ["adce", "·", "·", "·", "·", "·"],
                ["adceb", "·", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found", "1,2": "found", "1,3": "muted", "1,4": "muted", "1,5": "muted" },
            },
            { kind: "calc", label: "j = 1 · p[0] = '*'", left: "dp[0][1]", op: "←", right: "dp[0][0]", result: "T" },
          ],
        },
        {
          title: "dp[1][1]: the star can match 'a'",
          body:
            "`p[0] = '*'` is a star, so it can reuse itself: `dp[1][1] = dp[1][0] or dp[0][1]` = `F or T` = T. Read it as: drop the star (left) or let it swallow one more character (above).",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "*", "*a", "*a*", "*a*b"],
                ["∅", "T", "T", "F", "F", "F"],
                ["a", "F", "T", "·", "·", "·"],
                ["ad", "·", "·", "·", "·", "·"],
                ["adc", "·", "·", "·", "·", "·"],
                ["adce", "·", "·", "·", "·", "·"],
                ["adceb", "·", "·", "·", "·", "·"],
              ],
              states: { "2,2": "active", "2,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "dp[1][1]", left: "dp[1][0] or dp[0][1]", op: "=", right: "F or T", result: "T" },
          ],
        },
        {
          title: "dp[1][2]: 'a' matches 'a'",
          body:
            "`p[1] = 'a'` is a normal character. The diagonal `dp[0][1] = T` says the `*` before it matched empty, and `s[0] = 'a'` equals `p[1] = 'a'`.\n\n`T and T = T` - the first match between literal characters.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "*", "*a", "*a*", "*a*b"],
                ["∅", "T", "T", "F", "F", "F"],
                ["a", "F", "T", "T", "·", "·"],
                ["ad", "·", "·", "·", "·", "·"],
                ["adc", "·", "·", "·", "·", "·"],
                ["adce", "·", "·", "·", "·", "·"],
                ["adceb", "·", "·", "·", "·", "·"],
              ],
              states: { "2,3": "active", "1,2": "compare" },
            },
            { kind: "calc", label: "dp[1][2]", left: "dp[0][1] and ('a' == 'a')", op: "=", right: "T and T", result: "T", verdict: "match", verdictText: "cell becomes True" },
          ],
        },
        {
          title: "dp[1][4]: 'b' cannot match 'a'",
          body:
            "The last column of row `a`: `p[3] = 'b'` versus `s[0] = 'a'`. The diagonal `dp[0][3]` is already False, and the characters differ anyway - `F and F = F`.\n\nThe cell before it, `dp[1][3]`, came from the star: `dp[1][2] or dp[0][3]` = `T or F` = T. So row `a` is complete: `F T T T F`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "*", "*a", "*a*", "*a*b"],
                ["∅", "T", "T", "F", "F", "F"],
                ["a", "F", "T", "T", "T", "F"],
                ["ad", "·", "·", "·", "·", "·"],
                ["adc", "·", "·", "·", "·", "·"],
                ["adce", "·", "·", "·", "·", "·"],
                ["adceb", "·", "·", "·", "·", "·"],
              ],
              states: { "2,5": "active", "1,4": "compare" },
            },
            { kind: "calc", label: "dp[1][4]", left: "dp[0][3] and ('a' == 'b')", op: "=", right: "F and F", result: "F" },
          ],
        },
        {
          title: "Row ad: the star absorbs 'd'",
          body:
            "Adding `d`: the leading star keeps pulling True from above (`dp[2][1] = T`), `'d'` cannot match `'a'` (`dp[2][2] = F`), the next star reuses its row (`dp[2][3] = dp[2][2] or dp[1][3]` = `F or T` = T), and `'b'` still fails against `'d'` (`dp[2][4] = F`).\n\nThe row is `F T F T F` - stars are the only cells that stay True.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "*", "*a", "*a*", "*a*b"],
                ["∅", "T", "T", "F", "F", "F"],
                ["a", "F", "T", "T", "T", "F"],
                ["ad", "F", "T", "F", "T", "F"],
                ["adc", "·", "·", "·", "·", "·"],
                ["adce", "·", "·", "·", "·", "·"],
                ["adceb", "·", "·", "·", "·", "·"],
              ],
              states: { "3,4": "active", "3,3": "compare", "2,4": "compare" },
            },
            { kind: "calc", label: "dp[2][3]", left: "dp[2][2] or dp[1][3]", op: "=", right: "F or T", result: "T" },
          ],
        },
        {
          title: "Rows adc and adce: same shape",
          body:
            "Nothing new happens for `c` or `e`: a literal can never match `'a'`, while each star copies a True from the row above. Both rows come out `F T F T F`.\n\nThis is the point of the table - every row is a small, local question about the row above.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "*", "*a", "*a*", "*a*b"],
                ["∅", "T", "T", "F", "F", "F"],
                ["a", "F", "T", "T", "T", "F"],
                ["ad", "F", "T", "F", "T", "F"],
                ["adc", "F", "T", "F", "T", "F"],
                ["adce", "F", "T", "F", "T", "F"],
                ["adceb", "·", "·", "·", "·", "·"],
              ],
              states: { "4,2": "found", "4,4": "found", "5,2": "found", "5,4": "found" },
            },
          ],
        },
        {
          title: "dp[5][4]: 'b' closes the match",
          body:
            "Final row: the star absorbs `b` (`dp[5][1] = T`), `'a'` fails (`dp[5][2] = F`), the star reuses (`dp[5][3] = T`), and `'b'` matches `'b'` on the diagonal.\n\n`dp[5][4] = dp[4][3] and ('b' == 'b')` = `T and T` = T. The bottom-right cell is the answer to the whole problem.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["s \\ p", "∅", "*", "*a", "*a*", "*a*b"],
                ["∅", "T", "T", "F", "F", "F"],
                ["a", "F", "T", "T", "T", "F"],
                ["ad", "F", "T", "F", "T", "F"],
                ["adc", "F", "T", "F", "T", "F"],
                ["adce", "F", "T", "F", "T", "F"],
                ["adceb", "F", "T", "F", "T", "T"],
              ],
              states: { "6,5": "active", "5,4": "compare" },
            },
            { kind: "calc", label: "dp[5][4]", left: "dp[4][3] and ('b' == 'b')", op: "=", right: "T and T", result: "T", verdict: "match", verdictText: "the full string matches the full pattern" },
            { kind: "answer", label: "return", value: "True", sub: "dp[5][4]" },
          ],
        },
      ],
    },
    {
      id: "greedy-backtrack",
      name: "Greedy + star backtracking",
      tagline: "Walk both strings once. Only a star ever rewinds - and it only rewinds its match point forward.",
      time: "O(m · n) worst case",
      space: "O(1)",
      pseudocode: [
        "i = j = 0",
        "star = -1          # last '*' seen in p",
        "mark = 0           # where that star started matching",
        "while i < len(s):",
        "    if j < len(p) and (p[j] == '?' or p[j] == s[i]):",
        "        i += 1; j += 1",
        "    elif j < len(p) and p[j] == '*':",
        "        star = j; mark = i; j += 1",
        "    elif star != -1:                      # backtrack",
        "        mark += 1; i = mark; j = star + 1",
        "    else:",
        "        return False",
        "while j < len(p) and p[j] == '*':",
        "    j += 1",
        "return j == len(p)",
      ],
      code: `def is_match(s, p):
    i = j = 0
    star, mark = -1, 0
    while i < len(s):
        if j < len(p) and (p[j] == '?' or p[j] == s[i]):
            i += 1
            j += 1
        elif j < len(p) and p[j] == '*':
            star = j
            mark = i
            j += 1
        elif star != -1:
            mark += 1
            i = mark
            j = star + 1
        else:
            return False
    while j < len(p) and p[j] == '*':
        j += 1
    return j == len(p)`,
      steps: [
        {
          title: "A star at p[0]: remember it",
          body:
            "The greedy idea: match left to right, and when a star appears, **remember where it was** and where in `s` it started matching.\n\nHere `p[0] = '*'`, so `star = 0`, `mark = 0`, and `j` steps over it to 1. The star can always be revisited later.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "1" },
                { name: "star", value: "0", state: "active" },
                { name: "mark", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compute 'a' vs 'a'",
          body:
            "No decision yet - first compare the characters the two pointers show: `p[1] = 'a'` and `s[0] = 'a'`.\n\nThey are equal, so this pair can be consumed.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", label: "p[j] matches s[i]?", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "consume both" },
          ],
        },
        {
          title: "Advance both pointers",
          body:
            "Both characters are consumed: `i = 1`, `j = 2`. Nothing was skipped, and the remembered star is untouched.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "vars", items: [{ name: "star", value: "0" }, { name: "mark", value: "0" }] },
          ],
        },
        {
          title: "Second star: record and step over",
          body:
            "`p[2] = '*'` again: `star = 2`, `mark = 1` (the star starts matching at `s[1]`), then `j` moves to 3.\n\nThe old star at 0 is forgotten - the newest star is always the most useful one.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "star", value: "2", state: "active" },
                { name: "mark", value: "1", state: "active" },
                { name: "j", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Compute 'b' vs 'd'",
          body:
            "Compare `p[3] = 'b'` with `s[1] = 'd'`.\n\nThey differ and there is no `?`, so this attempt fails - but the remembered star gives us a way out.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", label: "p[j] matches s[i]?", left: "'b'", op: "==", right: "'d'", result: "False" },
          ],
        },
        {
          title: "Backtrack: let the star eat 'd'",
          body:
            "No character match and no new star, but `star != -1` - so the star at `p[2]` swallows one more character: `mark` goes 1 → 2, `i` resets to `mark`, and `j` resets to `star + 1 = 3`.\n\n`i` never moves backwards overall: it only moves forward through `mark`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "visited", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "star", value: "2" },
                { name: "mark", value: "2", state: "active" },
                { name: "i", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Compute 'b' vs 'c'",
          body:
            "Retry with `i = 2`: `p[3] = 'b'` against `s[2] = 'c'`.\n\nAnother mismatch - the star will have to eat again.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 1: "muted", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", label: "p[j] matches s[i]?", left: "'b'", op: "==", right: "'c'", result: "False" },
          ],
        },
        {
          title: "Backtrack again",
          body:
            "`mark` becomes 3, `i` follows it, `j` returns to 3. The star now covers `d` and `c`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "visited", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "star", value: "2" },
                { name: "mark", value: "3", state: "active" },
                { name: "i", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Compute 'b' vs 'e'",
          body:
            "`p[3] = 'b'` against `s[3] = 'e'`.\n\nStill no match - one more character must fall to the star.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 2: "muted", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", label: "p[j] matches s[i]?", left: "'b'", op: "==", right: "'e'", result: "False" },
          ],
        },
        {
          title: "Backtrack a third time",
          body:
            "`mark = 4`, `i = 4`, `j = 3`. The star now covers `dce` - exactly the split the lesson example describes.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "visited", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "star", value: "2" },
                { name: "mark", value: "4", state: "active" },
                { name: "i", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Compute 'b' vs 'b' → match",
          body:
            "Finally the characters agree: `'b' == 'b'`.\n\nThis consumes the last character of `s`, so the main loop can end.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 1: "muted", 2: "muted", 3: "muted", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", label: "p[j] matches s[i]?", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "last character consumed" },
          ],
        },
        {
          title: "Return j == len(p) → True",
          body:
            "Advance to `i = 5`, `j = 4`; the loop exits because `i == len(s)`. The trailing-star loop does nothing, and `j == len(p)` is True.\n\nThe star backtracked three times but never rescanned from scratch - that is why the space is O(1) and the usual case is close to linear.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "d", "c", "e", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["*", "a", "*", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "5", state: "found" },
                { name: "len(s)", value: "5", state: "found" },
                { name: "j", value: "4", state: "found" },
                { name: "len(p)", value: "4", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "O(m · n) worst case · O(1) space" },
          ],
        },
      ],
    },
  ],
};
