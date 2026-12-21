import type { Lesson } from "../../lib/types";

const chars = ["a", "a", "b"];

export const palindromePartitioning: Lesson = {
  question: 131,
  statement:
    "Given a string `s`, split it into substrings so that every substring is a palindrome, and return all possible palindrome partitionings of `s`. A palindrome reads the same forwards and backwards.",
  example: {
    input: 's = "aab"',
    output: '[["a","a","b"],["aa","b"]]',
    explanation:
      'Cuts after 0 and 1 give "a" | "a" | "b"; one cut after 1 gives "aa" | "b". "a" | "ab" fails because "ab" is not a palindrome.',
  },
  tags: ["String", "Dynamic Programming", "Backtracking"],
  approaches: [
    {
      id: "generate-all-then-filter",
      name: "Generate every partition, then filter",
      tagline: "Build all 2ⁿ⁻¹ cut patterns first and keep only the ones whose pieces are all palindromes.",
      time: "O(n · 2ⁿ)",
      space: "O(n · 2ⁿ)",
      pseudocode: [
        "parts = []",
        "generate(start, cur):",
        "    if start == len(s): parts.append(cur[:]); return",
        "    for end in range(start, len(s)):",
        "        cur.append(s[start:end + 1])",
        "        generate(end + 1, cur)",
        "        cur.pop()",
        "generate(0, [])",
        "return [p for p in parts if all(is_palindrome(x) for x in p)]",
      ],
      code: `def partition(s):
    parts = []

    def generate(start, cur):
        if start == len(s):
            parts.append(cur[:])
            return
        for end in range(start, len(s)):
            cur.append(s[start:end + 1])
            generate(end + 1, cur)
            cur.pop()

    generate(0, [])
    return [p for p in parts if all(x == x[::-1] for x in p)]`,
      steps: [
        {
          title: "A partition is just a set of cuts",
          body:
            "Every gap between two characters can either hold a cut or not. `'aab'` has 2 gaps, so there are 2² = 4 candidate partitions.\n\nThe first approach builds all of them and only checks palindromes at the very end.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              caption: "gaps after index 0 and after index 1 - each is cut or not",
            },
            { kind: "vars", items: [{ name: "gaps", value: "2" }, { name: "partitions", value: "2² = 4" }] },
          ],
        },
        {
          title: "Generate: path [a, a] appends 'b'",
          body:
            "`generate` appends the next piece `s[start:end+1]`, recurses, then pops it again. At `start = 2` the only piece left is `'b'`, so `cur = [a, a, b]` and the call `generate(3, ...)` sees `start == len(s)` and records it.\n\nThe same loop then produces `[a, ab]`, `[aa, b]` and `[aab]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "generate(3, [a, a, b])", args: "start == len → record", state: "active" },
                { name: "generate(2, [a, a])", args: "appended 'b'", state: "waiting" },
                { name: "generate(1, [a])", args: "waiting", state: "waiting" },
                { name: "generate(0, [])", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "hash", label: "cur", entries: [{ key: "path", value: "[a, a, b]", state: "new" }] },
          ],
        },
        {
          title: "Four partitions collected",
          body:
            "After the recursion unwinds, `parts` holds every way to cut `'aab'`. Nothing has been checked yet.\n\nNow the filter walks the list and tests each partition piece by piece.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "parts (4 candidates)",
              entries: [
                { key: "[a, a, b]", value: "candidate" },
                { key: "[a, ab]", value: "candidate" },
                { key: "[aa, b]", value: "candidate" },
                { key: "[aab]", value: "candidate" },
              ],
            },
          ],
        },
        {
          title: "Check [a, a, b]: all palindromes → keep",
          body:
            "Each piece is compared with its reverse: `'a' == 'a'`, `'a' == 'a'`, `'b' == 'b'`. All three pass, so this partition is kept.\n\nThe check happens before the keep decision - never the other way round.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "is_palindrome",
              entries: [
                { key: "'a' (1st)", value: "== 'a' ✓", state: "found" },
                { key: "'a' (2nd)", value: "== 'a' ✓", state: "found" },
                { key: "'b'", value: "== 'b' ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "all?", value: "True" }, { name: "kept", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Check [a, ab]: 'ab' fails → discard",
          body:
            "The second partition is `[a, ab]`. `'a'` passes, but for `'ab'` the first and last characters are `'a'` and `'b'` - not equal, so it is not a palindrome.\n\nOne failing piece is enough: the partition is thrown away.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "check 'ab'",
              chars: true,
              values: chars,
              states: { 1: "active", 2: "compare" },
              window: { from: 1, to: 2 },
              connectors: [{ from: 1, to: 2, label: "'ab'", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "is_palindrome",
              entries: [
                { key: "'a'", value: "✓" },
                { key: "'ab'", value: "'ab' ≠ 'ba' ✗", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "all?", value: "False" }, { name: "kept", value: "1" }] },
          ],
        },
        {
          title: "Check [aa, b]: both palindromes → keep",
          body:
            "`[aa, b]`: `'aa'` reads the same both ways (a == a) and `'b'` is a single character, trivially a palindrome. Kept.\n\nSo far: `[[a, a, b], [aa, b]]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "check 'aa'",
              chars: true,
              values: chars,
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 1 },
              connectors: [{ from: 0, to: 1, label: "'aa'", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "is_palindrome",
              entries: [
                { key: "'aa'", value: "== 'aa' ✓", state: "found" },
                { key: "'b'", value: "✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "all?", value: "True" }, { name: "kept", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Check [aab]: the whole string fails",
          body:
            "The last partition has a single piece, `'aab'`. Compare the ends: `'a'` versus `'b'` → mismatch, so it is not a palindrome and is discarded.\n\nFinal result: two partitions survive.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "check 'aab'",
              chars: true,
              values: chars,
              states: { 0: "active", 2: "compare" },
              window: { from: 0, to: 2 },
              connectors: [{ from: 0, to: 2, label: "'aab'", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "is_palindrome",
              entries: [{ key: "'aab'", value: "'aab' ≠ 'baa' ✗", state: "active" }],
            },
          ],
        },
        {
          title: "Return the survivors",
          body:
            "Only the partitions whose pieces were all palindromes remain. The filter is the entire decision logic of this approach - the generation never pruned anything.",
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '[["a","a","b"],["aa","b"]]',
              sub: "2 of the 4 cut patterns survive",
            },
          ],
        },
      ],
    },
    {
      id: "backtrack-prune",
      name: "Backtracking, check before cutting",
      tagline: "Build the partition piece by piece and drop a branch the moment its next piece is not a palindrome.",
      time: "O(n · 2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "backtrack(start, path):",
        "    if start == len(s): result.append(path[:]); return",
        "    for end in range(start, len(s)):",
        "        piece = s[start:end + 1]",
        "        if piece is not a palindrome: continue",
        "        path.append(piece)",
        "        backtrack(end + 1, path)",
        "        path.pop()",
        "backtrack(0, [])",
        "return result",
      ],
      code: `def partition(s):
    result = []

    def backtrack(start, path):
        if start == len(s):
            result.append(path[:])
            return
        for end in range(start, len(s)):
            piece = s[start:end + 1]
            if piece != piece[::-1]:
                continue
            path.append(piece)
            backtrack(end + 1, path)
            path.pop()

    backtrack(0, [])
    return result`,
      steps: [
        {
          title: "Start at index 0, empty path",
          body:
            "Instead of generating blindly, grow the partition left to right. `start` is where the next piece begins and `path` holds the pieces chosen so far.\n\nNothing has been cut yet.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "array", label: "s", chars: true, values: chars },
            { kind: "hash", label: "path", entries: [], emptyHint: "no pieces yet" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack(0, [])", args: "start = 0", state: "active" }] },
          ],
        },
        {
          title: "end = 0: piece = s[0:1] = 'a'",
          body:
            "The loop tries the shortest piece first: `piece = s[0:1] = 'a'`, the cell at index 0.\n\nBefore doing anything with it, the palindrome check runs.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "path", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "Check 'a': palindrome → cut",
          body:
            "`'a'` versus its reverse `'a'` - equal, so the check passes. Only now is the piece appended and `backtrack(1, [a])` called.\n\nThe parent frame pauses until the child returns.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "check 'a'",
              entries: [
                { key: "piece", value: "'a'" },
                { key: "piece[::-1]", value: "'a'" },
                { key: "palindrome?", value: "yes → cut", state: "found" },
              ],
            },
            { kind: "hash", label: "path", entries: [{ key: "'a'", value: "cut at 0", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1, [a])", args: "start = 1", state: "active" },
                { name: "backtrack(0, [])", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "start = 1: 'a' passes again",
          body:
            "At `start = 1`, `end = 1` gives `piece = 'a'`. The check passes again, so the path becomes `[a, a]` and the recursion moves to index 2.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 0: "visited", 1: "active" },
              window: { from: 1, to: 1 },
            },
            { kind: "hash", label: "path", entries: [{ key: "'a'", value: "from 0" }, { key: "'a'", value: "from 1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(2, [a, a])", args: "start = 2", state: "active" },
                { name: "backtrack(1, [a])", args: "waiting", state: "waiting" },
                { name: "backtrack(0, [])", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "'b' passes → start 3 = len → record",
          body:
            "At `start = 2` the only piece is `'b'`, a palindrome. Cutting it gives `start = 3`, which equals `len(s)` - so `[a, a, b]` is a complete partition and is recorded.\n\nThen the frames unwind and the loop continues where it stopped.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(3, [a, a, b])", args: "start == len → record", state: "active" },
                { name: "backtrack(2, [a, a])", args: "waiting", state: "waiting" },
                { name: "backtrack(1, [a])", args: "waiting", state: "waiting" },
                { name: "backtrack(0, [])", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "hash", label: "result", entries: [{ key: "1", value: "[a, a, b]", state: "found" }] },
          ],
        },
        {
          title: "Back at start = 1: check 'ab'",
          body:
            "The pop removed `'b'`, and the loop tries the longer piece `s[1:3] = 'ab'`. Check first: `'ab'` versus `'ba'` - mismatch, not a palindrome.\n\nSo the `continue` fires: no append, no recursion.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 1: "active", 2: "compare" },
              window: { from: 1, to: 2 },
              connectors: [{ from: 1, to: 2, label: "'ab'", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "check 'ab'",
              entries: [
                { key: "piece", value: "'ab'" },
                { key: "piece[::-1]", value: "'ba'" },
                { key: "palindrome?", value: "no → continue", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Back at 0: 'aa' passes → 'b' → record",
          body:
            "At `start = 0`, `end = 1` gives `'aa'`: `'aa' == 'aa'` → cut. From `start = 2`, `'b'` passes too, so `[aa, b]` is recorded.\n\nSame prefix `'aa'`, different partition.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 0: "active", 1: "compare", 2: "visited" },
              window: { from: 0, to: 1 },
              connectors: [{ from: 0, to: 1, label: "'aa'", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "1", value: "[a, a, b]" },
                { key: "2", value: "[aa, b]", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(2, [aa])", args: "then 'b' → record", state: "active" },
                { name: "backtrack(0, [])", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Last try: 'aab' fails → done",
          body:
            "Finally `end = 2` gives the whole string `'aab'`: `'aab'` versus `'baa'` → not a palindrome, skipped. The loop at `start = 0` is exhausted.\n\nPruning never changed which partitions survive - it only stopped hopeless branches early.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 0: "active", 2: "compare" },
              window: { from: 0, to: 2 },
              connectors: [{ from: 0, to: 2, label: "'aab'", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "check 'aab'",
              entries: [{ key: "palindrome?", value: "no → continue", state: "muted" }],
            },
          ],
        },
        {
          title: "Return both partitions",
          body:
            "Every cut was validated before it was made, so `result` never contains a bad partition - no final filter is needed.",
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '[["a","a","b"],["aa","b"]]',
              sub: "checked at each cut · O(n) path space",
            },
          ],
        },
      ],
    },
    {
      id: "dp-table-backtracking",
      name: "Palindrome table + backtracking",
      tagline: "Precompute is_palindrome for every substring once, then each cut test is a single table lookup.",
      time: "O(n² + n · 2ⁿ)",
      space: "O(n²)",
      pseudocode: [
        "pal = n x n, all False",
        "for i from n-1 down to 0:",
        "    for j from i to n-1:",
        "        pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i+1][j-1])",
        "result = []",
        "backtrack(start, path):",
        "    if start == n: result.append(path[:]); return",
        "    for end in range(start, n):",
        "        if pal[start][end]:",
        "            path.append(s[start:end + 1])",
        "            backtrack(end + 1, path)",
        "            path.pop()",
        "backtrack(0, [])",
        "return result",
      ],
      code: `def partition(s):
    n = len(s)
    pal = [[False] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i + 1][j - 1])

    result = []

    def backtrack(start, path):
        if start == n:
            result.append(path[:])
            return
        for end in range(start, n):
            if pal[start][end]:
                path.append(s[start:end + 1])
                backtrack(end + 1, path)
                path.pop()

    backtrack(0, [])
    return result`,
      steps: [
        {
          title: "Fill the table: pal[2][2]",
          body:
            "`pal[i][j]` answers *is `s[i:j+1]` a palindrome?* once, so the search never re-checks characters. The loops run `i` from the end backwards, and `j` from `i` forward - shorter spans are ready before longer ones need them.\n\nFirst cell: `i = j = 2`, `'b' == 'b'`, span 0 < 2 → True.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "T"],
              ],
              states: { "2,2": "found" },
              caption: "row i, column j · '·' = not filled yet",
            },
            {
              kind: "hash",
              label: "pal[2][2]",
              entries: [
                { key: "s[2] vs s[2]", value: "'b' == 'b'" },
                { key: "span", value: "0 < 2 → True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "pal[1][2]: 'a' vs 'b' → False",
          body:
            "`i = 1`: `pal[1][1]` is a single character → True. Then `j = 2`: the ends are `s[1] = 'a'` and `s[2] = 'b'`.\n\nThey differ, so the whole `and` is False - `pal[2][1]` is never even read.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["·", "·", "·"],
                ["·", "T", "F"],
                ["·", "·", "T"],
              ],
              states: { "1,1": "found", "1,2": "active" },
            },
            {
              kind: "hash",
              label: "pal[1][2]",
              entries: [
                { key: "s[1] vs s[2]", value: "'a' ≠ 'b'" },
                { key: "result", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "pal[0][1]: 'a' == 'a', span 1 → True",
          body:
            "`i = 0`: `pal[0][0]` is True. For `j = 1` the ends match (`'a' == 'a'`) and the span is `j - i = 1 < 2`.\n\nBecause the span is short, the second half of the condition is already satisfied - no inner cell is needed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "T", "·"],
                ["·", "T", "F"],
                ["·", "·", "T"],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            {
              kind: "hash",
              label: "pal[0][1]",
              entries: [
                { key: "s[0] vs s[1]", value: "'a' == 'a'" },
                { key: "span", value: "1 < 2 → True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "pal[0][2]: 'a' vs 'b' → False",
          body:
            "Last cell: the ends are `'a'` and `'b'` - mismatch → False, even though the inner substring `s[1:2] = 'a'` is a palindrome.\n\nThe table is complete.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "T", "F"],
                ["·", "T", "F"],
                ["·", "·", "T"],
              ],
              states: { "0,2": "active", "1,1": "found" },
              caption: "pal[1][1] = T is never read - the ends already differ",
            },
          ],
        },
        {
          title: "Backtrack: pal[0][0] = T → cut 'a'",
          body:
            "The search reuses the table: at `start = 0`, `end = 0` looks up `pal[0][0]` = True → cut `'a'` and recurse to index 1.\n\nThat is one array access instead of comparing characters again.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "T", "F"],
                ["·", "T", "F"],
                ["·", "·", "T"],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(1, [a])", args: "pal[0][0] = T", state: "active" },
                { name: "backtrack(0, [])", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "start = 1: pal[1][1] = T, pal[1][2] = F",
          body:
            "From `start = 1`, `end = 1` → `pal[1][1]` = True → cut, recurse to 2. Later `end = 2` → `pal[1][2]` = False → skip `'ab'` without comparing a single character.\n\nThe table answers both questions instantly.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 0: "visited", 1: "active", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "T", "F"],
                ["·", "T", "F"],
                ["·", "·", "T"],
              ],
              states: { "1,1": "found", "1,2": "muted" },
            },
          ],
        },
        {
          title: "start = 2: pal[2][2] = T → record",
          body:
            "The last piece `'b'` is approved by `pal[2][2]`, so `start` reaches `n = 3` and `[a, a, b]` is recorded.\n\nThen the path pops back and other branches continue.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "T", "F"],
                ["·", "T", "F"],
                ["·", "·", "T"],
              ],
              states: { "2,2": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(3, [a, a, b])", args: "start == n → record", state: "active" },
                { name: "backtrack(2, [a, a])", args: "waiting", state: "waiting" },
                { name: "backtrack(1, [a])", args: "waiting", state: "waiting" },
                { name: "backtrack(0, [])", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "hash", label: "result", entries: [{ key: "1", value: "[a, a, b]", state: "found" }] },
          ],
        },
        {
          title: "Back at 0: pal[0][1] = T → record [aa, b]",
          body:
            "After the first branch pops out, `end = 1` at `start = 0`: `pal[0][1]` = True → cut `'aa'`, recurse to 2, `pal[2][2]` = True → record `[aa, b]`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "T", "F"],
                ["·", "T", "F"],
                ["·", "·", "T"],
              ],
              states: { "0,1": "active", "2,2": "found" },
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "1", value: "[a, a, b]" },
                { key: "2", value: "[aa, b]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "pal[0][2] = F → skip 'aab'",
          body:
            "The final candidate is the whole string, and `pal[0][2]` is False, so it is skipped in one lookup. The loop ends.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "pal",
              rows: [
                ["T", "T", "F"],
                ["·", "T", "F"],
                ["·", "·", "T"],
              ],
              states: { "0,2": "muted" },
            },
            { kind: "vars", items: [{ name: "pal[0][2]", value: "False" }, { name: "decision", value: "skip 'aab'", state: "muted" }] },
          ],
        },
        {
          title: "Return the partitions",
          body:
            "The table costs O(n²) once; each candidate cut afterwards is O(1). The number of partitions can still be exponential, so that part dominates on nasty inputs like `'aaaaaaaa'`.",
          visual: [
            {
              kind: "matrix",
              label: "pal (final)",
              rows: [
                ["T", "T", "F"],
                ["·", "T", "F"],
                ["·", "·", "T"],
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '[["a","a","b"],["aa","b"]]',
              sub: "O(n²) table · O(1) per cut check",
            },
          ],
        },
      ],
    },
  ],
};
