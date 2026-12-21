import type { Lesson } from "../../lib/types";

export const palindromePartitioningII: Lesson = {
  question: 132,
  statement:
    "Given a string `s`, partition it so that every substring is a palindrome, and return the minimum number of cuts needed. A cut goes between two characters, and a piece that is already a palindrome needs no cuts after it.",
  example: {
    input: 's = "aab"',
    output: "1",
    explanation: 'Cut once: "aa" | "b" - both pieces are palindromes. Cutting every character ("a" | "a" | "b") would cost 2.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute-force recursion",
      tagline: "If the rest is a palindrome, stop cutting; otherwise cut after every palindromic prefix and recurse on what remains.",
      time: "O(2ⁿ) worst case",
      space: "O(n) recursion depth",
      pseudocode: [
        "solve(start):",
        "    if s[start:] is a palindrome:",
        "        return 0",
        "    best = n - 1",
        "    for end in start..n-2:",
        "        if s[start:end+1] is a palindrome:",
        "            best = min(best, 1 + solve(end + 1))",
        "    return best",
        "return solve(0)",
      ],
      code: `def min_cut(s):
    n = len(s)
    def is_pal(i, j):
        while i < j:
            if s[i] != s[j]:
                return False
            i += 1
            j -= 1
        return True
    def solve(start):
        if is_pal(start, n - 1):
            return 0
        best = n - 1
        for end in range(start, n - 1):
            if is_pal(start, end):
                best = min(best, 1 + solve(end + 1))
        return best
    return solve(0)`,
      steps: [
        {
          title: 'solve(0): is "aab" a palindrome?',
          body:
            "`solve(start)` answers: what is the fewest cuts for the suffix `s[start:]`? The free shortcut comes first - if the whole suffix is already a palindrome, no cut is needed.\n\nCheck `\"aab\"` from both ends: `s[0] = 'a'` against `s[2] = 'b'` - they differ, so the suffix is not a palindrome and a cut must happen somewhere.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "compare", 2: "compare" },
              window: { from: 0, to: 2 },
              connectors: [{ from: 0, to: 2, label: "'a' vs 'b'", tone: "amber" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
            { kind: "frames", label: "call stack", frames: [{ name: "solve(0)", args: 'suffix = "aab"', state: "active" }] },
          ],
        },
        {
          title: 'Cut after "a" → solve(1)',
          body:
            "The loop tries every `end`: whenever `s[start:end+1]` is a palindrome, a cut right after it is legal, and the rest costs `solve(end + 1)` more.\n\n`end = 0`: `\"a\"` is trivially a palindrome, so the first candidate is `1 + solve(1)`. Its value is still unknown - the rest of the string must be solved first.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
              pointers: [{ name: "end", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }, { name: "candidate", value: "1 + solve(1)" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1)", args: 'suffix = "ab"', state: "active" },
                { name: "solve(0)", args: "end = 0 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'solve(1): "ab" is not a palindrome',
          body:
            "Inside `solve(1)` the suffix is `\"ab\"`: `'a'` against `'b'` - mismatch, so no free shortcut. `best` starts at `n - 1 = 2`, a safe upper bound, and prefixes are tried again.\n\nOnly `end = 1` is in range for this suffix.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
              connectors: [{ from: 1, to: 2, label: "'a' vs 'b'", tone: "amber" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1)", args: 'suffix = "ab"', state: "active" },
                { name: "solve(0)", args: "waiting for solve(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'Cut after "a" again → solve(2)',
          body:
            "`end = 1`: the prefix `\"a\"` is a palindrome, so the candidate is `1 + solve(2)`. Only one character is left after this cut.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 1: "found" },
              window: { from: 1, to: 1 },
              pointers: [{ name: "end", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(2)", args: 'suffix = "b"', state: "active" },
                { name: "solve(1)", args: "end = 1 · waiting", state: "waiting" },
                { name: "solve(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'solve(2): "b" is a palindrome → 0',
          body:
            "`solve(2)` hits the base shortcut: a single character is always a palindrome, so it returns 0 - the last piece never needs a cut after it.\n\nThis 0 unwinds into `solve(1)`.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 2: "found" },
              window: { from: 2, to: 2 },
            },
            { kind: "vars", items: [{ name: "returns", value: "0", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(2)", args: "base case → return 0", state: "returning" },
                { name: "solve(1)", args: "waiting", state: "waiting" },
                { name: "solve(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "solve(1) = 1 → candidate 2",
          body:
            "Back in `solve(1)`: `best = min(2, 1 + 0) = 1`. The suffix `\"ab\"` needs exactly one cut.\n\nThat value returns to `solve(0)`, whose first candidate becomes `1 + 1 = 2` - no better than the current best 2.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "1 + solve(2)", left: "1", op: "+", right: "0", result: "1" },
            { kind: "calc", label: "1 + solve(1)", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1)", args: "return 1", state: "returning" },
                { name: "solve(0)", args: "candidate = 2", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }, { name: "candidate", value: "2" }] },
          ],
        },
        {
          title: '"aa" is a palindrome → best = 1',
          body:
            "`end = 1` at `solve(0)`: `\"aa\"` is a palindrome. `solve(2)` is recomputed from scratch - there is no memoisation - and returns 0 again, so the candidate is `1 + 0 = 1` and `best` drops from 2 to 1.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
              connectors: [{ from: 0, to: 1, label: "'a' = 'a'", tone: "mint" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match" },
            { kind: "calc", label: "1 + solve(2)", left: "1", op: "+", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: '"aab" is not a palindrome → return 1',
          body:
            "`end = 2`: `'a'` vs `'b'` fails, so the loop ends and `solve(0)` returns `best = 1`.\n\nCorrect - but the same suffixes were solved over and over, which is exponential work. The next approach remembers the palindromes instead.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: 'one cut: "aa" | "b"' },
          ],
        },
      ],
    },
    {
      id: "pal-table-suffix-dp",
      name: "Palindrome table + suffix DP",
      tagline: "Precompute which substrings are palindromes, then fill cuts[i] = fewest cuts for the suffix s[i:] from right to left.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "pal = n x n table of False",
        "cuts[i] = n - 1 - i for all i      # cuts[n] = -1 sentinel",
        "for i from n-1 down to 0:",
        "    for j from i to n-1:",
        "        if s[i] == s[j] and (j - i < 2 or pal[i+1][j-1]):",
        "            pal[i][j] = True",
        "            cuts[i] = min(cuts[i], cuts[j+1] + 1)",
        "return cuts[0]",
      ],
      code: `def min_cut(s):
    n = len(s)
    pal = [[False] * n for _ in range(n)]
    cuts = [n - 1 - i for i in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            if s[i] == s[j] and (j - i < 2 or pal[i + 1][j - 1]):
                pal[i][j] = True
                cuts[i] = min(cuts[i], cuts[j + 1] + 1)
    return cuts[0]`,
      steps: [
        {
          title: "Set up the table and the cuts",
          body:
            "`pal[i][j]` will answer: is `s[i..j]` a palindrome? A longer substring only ever needs the entry just inside it, so the table fills from the bottom-right towards the top-left.\n\n`cuts[i]` is the fewest cuts for the suffix `s[i:]`, initialised to the worst case - cut between every pair of characters. The extra slot `cuts[3] = -1` is a sentinel: a palindrome that runs to the end pays `-1 + 1 = 0` cuts.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "pal · pal[i][j] = is s[i..j] a palindrome?",
              rows: [
                ["F", "F", "F"],
                ["F", "F", "F"],
                ["F", "F", "F"],
              ],
              caption: "rows i = left end · columns j = right end · nothing known yet",
            },
            {
              kind: "array",
              label: "cuts · cuts[i] = min cuts for s[i:]",
              values: [2, 1, 0, -1],
              indexLabels: ["s[0:]", "s[1:]", "s[2:]", "ε"],
              states: { 3: "muted" },
              caption: "cuts[3] = -1 is the sentinel for the empty suffix",
            },
          ],
        },
        {
          title: 'i = 2, j = 2: compare "b" with itself',
          body:
            "Start at the last row, `i = 2`. Compare the two ends of `s[2..2]`: `'b' == 'b'` → True. The length is `j - i + 1 = 1`, and `j - i = 0 < 2`, so there is no inside part left to check.\n\nEverything the `if` needs is now known - it will pass.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 2: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "gap 0 < 2 → no inside to check" },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["F", "F", "F"],
                ["F", "F", "F"],
                ["F", "F", "F"],
              ],
              states: { "2,2": "active" },
              caption: "being tested - not written yet",
            },
          ],
        },
        {
          title: "Write pal[2][2], relax cuts[2]",
          body:
            "The condition held, so mark `pal[2][2] = True` and relax the cut count: `cuts[2] = min(cuts[2], cuts[3] + 1) = min(0, -1 + 1) = 0`.\n\nThe suffix `\"b\"` is one palindrome - zero cuts, already optimal.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "cuts[3] + 1", left: "-1", op: "+", right: "1", result: "0" },
            { kind: "calc", label: "cuts[2] = min(cuts[2], 0)", left: "0", op: "min", right: "0", result: "0" },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["F", "F", "F"],
                ["F", "F", "F"],
                ["F", "F", "T"],
              ],
              states: { "2,2": "found" },
            },
            {
              kind: "array",
              label: "cuts",
              values: [2, 1, 0, -1],
              indexLabels: ["s[0:]", "s[1:]", "s[2:]", "ε"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: 'i = 1, j = 1: "a" is a palindrome',
          body:
            "Move one row up. `s[1] == s[1]` and the gap is 0 → palindrome. `cuts[1] = min(cuts[1], cuts[2] + 1) = min(1, 0 + 1) = 1`.\n\nThe suffix `\"ab\"` keeps its 1 cut - the check simply confirmed the bound.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match" },
            { kind: "calc", label: "cuts[1] = min(cuts[1], cuts[2] + 1)", left: "1", op: "min", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["F", "F", "F"],
                ["F", "T", "F"],
                ["F", "F", "T"],
              ],
              states: { "1,1": "found", "2,2": "visited" },
            },
            {
              kind: "array",
              label: "cuts",
              values: [2, 1, 0, -1],
              indexLabels: ["s[0:]", "s[1:]", "s[2:]", "ε"],
              states: { 1: "found", 2: "visited" },
            },
          ],
        },
        {
          title: 'i = 1, j = 2: "ab" is not a palindrome',
          body:
            "`s[1] = 'a'` against `s[2] = 'b'` → mismatch. The `if` is False, so nothing is written: `pal[1][2]` stays False and `cuts[1]` keeps 1.\n\nNotice the order - the comparison happens first, the skip is its consequence.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["F", "F", "F"],
                ["F", "T", "F"],
                ["F", "F", "T"],
              ],
              states: { "1,2": "compare", "1,1": "visited" },
              caption: "row 1 is scanned left → right",
            },
            {
              kind: "array",
              label: "cuts",
              values: [2, 1, 0, -1],
              indexLabels: ["s[0:]", "s[1:]", "s[2:]", "ε"],
            },
          ],
        },
        {
          title: 'i = 0, j = 0: "a" is a palindrome',
          body:
            "Row 0 decides the answer. `\"a\"` is a palindrome, so `cuts[0] = min(cuts[0], cuts[1] + 1) = min(2, 1 + 1) = 2`.\n\nStill the pessimistic bound - one cut per gap - because the longer palindromes starting at 0 have not been seen yet.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match" },
            { kind: "calc", label: "cuts[0] = min(cuts[0], cuts[1] + 1)", left: "2", op: "min", right: "2", result: "2" },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "F", "F"],
                ["F", "T", "F"],
                ["F", "F", "T"],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "array",
              label: "cuts",
              values: [2, 1, 0, -1],
              indexLabels: ["s[0:]", "s[1:]", "s[2:]", "ε"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: 'i = 0, j = 1: is "aa" a palindrome?',
          body:
            "Now `s[0] = 'a'` and `s[1] = 'a'`: equal. The gap is `j - i = 1 < 2`, so `\"aa\"` is a palindrome without consulting the table at all.\n\nThe condition is true - but the writes happen in the next step.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "'a' = 'a'", tone: "amber" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "gap 1 < 2 → palindrome" },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "F", "F"],
                ["F", "T", "F"],
                ["F", "F", "T"],
              ],
              states: { "0,1": "active" },
              caption: "about to be written",
            },
          ],
        },
        {
          title: "Write pal[0][1], cuts[0] drops to 1",
          body:
            "Write `pal[0][1] = True`, then `cuts[0] = min(cuts[0], cuts[2] + 1) = min(2, 1) = 1`.\n\nThis is the winning cut: `\"aa\" | \"b\"` - one cut, then a palindromic suffix that costs 0.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "cuts[2] + 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "cuts[0] = min(cuts[0], 1)", left: "2", op: "min", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "T", "F"],
                ["F", "T", "F"],
                ["F", "F", "T"],
              ],
              states: { "0,1": "found", "0,0": "visited" },
            },
            {
              kind: "array",
              label: "cuts",
              values: [1, 1, 0, -1],
              indexLabels: ["s[0:]", "s[1:]", "s[2:]", "ε"],
              states: { 0: "found" },
              caption: "cuts[0] improved from 2 to 1",
            },
          ],
        },
        {
          title: 'i = 0, j = 2: "aab" is not a palindrome',
          body:
            "`'a'` against `'b'` → mismatch, so no write. That was the last cell: the double loop is done and every entry of `pal` is final.\n\nOnly `cuts[0]` matters now.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
            {
              kind: "matrix",
              label: "pal · final",
              rows: [
                ["T", "T", "F"],
                ["F", "T", "F"],
                ["F", "F", "T"],
              ],
              states: { "0,2": "compare" },
            },
            {
              kind: "array",
              label: "cuts · final",
              values: [1, 1, 0, -1],
              indexLabels: ["s[0:]", "s[1:]", "s[2:]", "ε"],
            },
          ],
        },
        {
          title: "Return cuts[0] = 1",
          body:
            "`cuts[0] = 1` is the fewest cuts for the whole string.\n\nEvery cell was filled in O(1) from already-known values, so the table costs O(n²) time - and O(n²) memory, which the next approach removes.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "cuts · final",
              values: [1, 1, 0, -1],
              indexLabels: ["s[0:]", "s[1:]", "s[2:]", "ε"],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "cuts[0] · O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "expand-around-centers",
      name: "Expand around centers",
      tagline: "Every palindrome is a center growing outward - expand each center and relax the cut count of the prefix it completes. No table, O(n) space.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "cuts[i] = i for all i               # cuts[i] = min cuts for s[:i+1]",
        "for center in 0..n-1:",
        "    for parity in (0, 1):            # 0 = odd, 1 = even",
        "        left, right = center, center + parity",
        "        while left >= 0 and right < n and s[left] == s[right]:",
        "            before = cuts[left-1] + 1 if left > 0 else 0",
        "            cuts[right] = min(cuts[right], before)",
        "            left -= 1; right += 1",
        "return cuts[n-1]",
      ],
      code: `def min_cut(s):
    n = len(s)
    cuts = [i for i in range(n)]
    for center in range(n):
        for parity in (0, 1):
            left, right = center, center + parity
            while left >= 0 and right < n and s[left] == s[right]:
                before = cuts[left - 1] + 1 if left > 0 else 0
                cuts[right] = min(cuts[right], before)
                left -= 1
                right += 1
    return cuts[n - 1]`,
      steps: [
        {
          title: "Prefix cuts instead of suffix cuts",
          body:
            "Flip the definition: `cuts[i]` = fewest cuts for the prefix `s[:i+1]`. The worst case for a prefix of length `i + 1` is `i` cuts - one between every pair of characters - so start with `cuts = [0, 1, 2]`.\n\nA palindrome `s[left..right]` is a final piece of that prefix: it costs `cuts[left-1] + 1` (or 0 when `left = 0`). Expanding every center finds all palindromes, so no table is needed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "cuts · cuts[i] = min cuts for s[:i+1]",
              values: [0, 1, 2],
              indexLabels: ["a", "aa", "aab"],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "space", value: "one array" }] },
          ],
        },
        {
          title: 'center 0 · odd: "a" → cuts[0] = 0',
          body:
            "`parity = 0` means odd-length palindromes: `left = right = center`. `'a' == 'a'` - a palindrome `[0..0]`. The part before it is empty, so `before = 0` and `cuts[0] = min(0, 0) = 0`.\n\nExpand once more: `left` becomes -1 and the while loop stops.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "before", value: "0" }, { name: "cuts[0]", value: "min(0, 0) = 0", state: "new" }] },
            {
              kind: "array",
              label: "cuts",
              values: [0, 1, 2],
              indexLabels: ["a", "aa", "aab"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: 'center 0 · even: "aa" → cuts[1] = 0',
          body:
            "`parity = 1` means even-length palindromes: `left = 0, right = 1`. `'a' == 'a'` - so `\"aa\"` is a palindrome. Again `left = 0`, so `before = 0` and `cuts[1] = min(1, 0) = 0` - the prefix `\"aa\"` needs no cuts.\n\nThe next expansion leaves the string on the left, so this center is done.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "before", value: "0" }, { name: "cuts[1]", value: "min(1, 0) = 0", state: "new" }] },
            {
              kind: "array",
              label: "cuts",
              values: [0, 0, 2],
              indexLabels: ["a", "aa", "aab"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: 'center 1 · odd: "a" → no change',
          body:
            "Center 1, odd: the palindrome is `[1..1] = \"a\"`. Now `left = 1 > 0`, so `before = cuts[0] + 1 = 1` and `cuts[1] = min(0, 1) = 0`.\n\nNo improvement - `\"aa\"` is already cut-free - but the formula was applied honestly before deciding.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 1: "found" },
              window: { from: 1, to: 1 },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "before", value: "cuts[0] + 1 = 1" }, { name: "cuts[1]", value: "min(0, 1) = 0" }] },
          ],
        },
        {
          title: 'expand [0..2]: "aab" → stop',
          body:
            "After the update, the expansion grows to `left = 0, right = 2`. Compare the new ends: `'a'` vs `'b'` - mismatch, so the while condition fails and this center stops.\n\nOnly palindromes are ever relaxed - a non-palindrome never touches `cuts`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "compare", 2: "compare" },
              window: { from: 0, to: 2 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "'a' vs 'b'", tone: "amber" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
          ],
        },
        {
          title: 'center 1 · even: "ab" → stop',
          body:
            "Even center at 1: `left = 1, right = 2`. `'a'` vs `'b'` → mismatch, the while body never runs and `cuts` is untouched.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
          ],
        },
        {
          title: 'center 2 · odd: "b" → cuts[2] = 1',
          body:
            "Last odd center: `[2..2] = \"b\"`. `before = cuts[1] + 1 = 0 + 1 = 1`, so `cuts[2] = min(2, 1) = 1`.\n\nThe whole string needs one cut - the value we will return.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 2: "found" },
              window: { from: 2, to: 2 },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "before", value: "cuts[1] + 1 = 1" }, { name: "cuts[2]", value: "min(2, 1) = 1", state: "new" }] },
            {
              kind: "array",
              label: "cuts",
              values: [0, 0, 1],
              indexLabels: ["a", "aa", "aab"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "center 2 · even: right is out of range",
          body:
            "The last even center would be `left = 2, right = 3`, but `right < n` fails immediately (`n = 3`). Nothing runs.\n\nEvery center is now exhausted - one pass over all centers is enough.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 2: "muted" },
            },
            { kind: "vars", items: [{ name: "left", value: "2" }, { name: "right", value: "3 = n → stop" }] },
          ],
        },
        {
          title: "Return cuts[2] = 1",
          body:
            "Each center expands at most O(n) times before hitting an end, and there are O(n) centers - O(n²) time in total. Memory is just the `cuts` array: O(n).\n\nFinal answer: 1 cut.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "cuts · final",
              values: [0, 0, 1],
              indexLabels: ["a", "aa", "aab"],
              states: { 2: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: 'cuts[2] · O(n²) time · O(n) space' },
          ],
        },
      ],
    },
  ],
};
