import type { Lesson } from "../../lib/types";

export const restoreTheArray: Lesson = {
  question: 1416,
  statement:
    "A program printed an array of positive integers as a single string `s` with no spaces. Every number in the array was between `1` and `k`, and no number had a leading zero. Return the number of different arrays that could have produced `s`, modulo `10^9 + 7`.",
  example: {
    input: 's = "1317", k = 2000',
    output: "8",
    explanation:
      "The 8 arrays are [1317], [131, 7], [13, 17], [13, 1, 7], [1, 317], [1, 31, 7], [1, 3, 17] and [1, 3, 1, 7].",
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "naive-recursion",
      name: "Naive recursion",
      tagline: "At each position try every piece length, recurse on the rest, and add the ways up.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "def number_of_arrays(s, k):",
        "    def count(i):",
        "        if i == len(s):",
        "            return 1",
        "        if s[i] == \"0\":",
        "            return 0",
        "        total = 0",
        "        num = 0",
        "        for j in range(i, len(s)):",
        "            num = num * 10 + int(s[j])",
        "            if num > k:",
        "                break",
        "            total += count(j + 1)",
        "        return total",
        "    return count(0) % (10**9 + 7)",
      ],
      code: `def number_of_arrays(s, k):
    def count(i):
        if i == len(s):
            return 1
        if s[i] == "0":
            return 0
        total = 0
        num = 0
        for j in range(i, len(s)):
            num = num * 10 + int(s[j])
            if num > k:
                break
            total += count(j + 1)
        return total
    return count(0) % (10**9 + 7)`,
      steps: [
        {
          title: "count(i): ways to parse s[i:]",
          body:
            "The most literal idea: from position `i`, cut off a piece of every possible length, and for each valid piece recurse on what remains. `count(i)` returns how many arrays the suffix `s[i:]` can produce.\n\nStart with `count(0)` on `s = '1317'` and `k = 2000`.",
          pseudoLine: 15,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "3", "1", "7"],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count(0)", args: "suffix '1317'", state: "active" }],
            },
          ],
        },
        {
          title: "First piece '1' → count(1)",
          body:
            "At `i = 0`, `j = 0` builds `num = 1`. It is ≤ 2000, so this piece is legal and we recurse on the rest: `count(1)`.\n\nThe caller freezes until that call returns.",
          pseudoLine: 13,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "3", "1", "7"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              label: "num ≤ k",
              left: "1",
              op: "≤",
              right: "2000",
              result: "True",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(1)", args: "suffix '317'", state: "active" },
                { name: "count(0)", args: "waiting for count(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The chain digs to count(4)",
          body:
            "Each call takes its first piece and recurses: `count(1)` tries `'3'` → `count(2)`, which tries `'1'` → `count(3)`, which tries `'7'` → `count(4)`.\n\nFive frames deep, and not one result has been computed yet.",
          pseudoLine: 13,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "3", "1", "7"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(4)", args: "i = 4", state: "active" },
                { name: "count(3)", args: "num = 7", state: "waiting" },
                { name: "count(2)", args: "num = 1", state: "waiting" },
                { name: "count(1)", args: "num = 3", state: "waiting" },
                { name: "count(0)", args: "num = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: i == len(s) → 1",
          body:
            "At `i = 4`, `i == len(s)` is true: nothing is left to parse, and the empty suffix has exactly one parse. Return 1.\n\nThat 1 travels back up as 'the choices made so far form one complete array'.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "len(s)", value: "4" },
                { name: "i == len(s)", value: "true", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(4)", args: "return 1", state: "returning" },
                { name: "count(3)", args: "waiting", state: "waiting" },
                { name: "count(2)", args: "waiting", state: "waiting" },
                { name: "count(1)", args: "waiting", state: "waiting" },
                { name: "count(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(3) returns 1",
          body:
            "Back in `count(3)`: its only piece `'7'` contributed `count(4) = 1`, so `total = 1` and it returns 1.\n\nThe next frame, `count(2)`, is now unblocked.",
          pseudoLine: 14,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(3)", args: "return 1", state: "returning" },
                { name: "count(2)", args: "waiting", state: "waiting" },
                { name: "count(1)", args: "waiting", state: "waiting" },
                { name: "count(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(2) recomputes count(4)",
          body:
            "`count(2)` first got `count(3) = 1` for the piece `'1'`. Then `j = 3` builds `'17'`, legal, and calls **count(4) again** - the same suffix that was already solved one step ago.\n\nWithout memory, it redoes that work from scratch.",
          pseudoLine: 13,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "3", "1", "7"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(4)", args: "called again", state: "active" },
                { name: "count(2)", args: "waiting for count(4)", state: "waiting" },
                { name: "count(1)", args: "waiting", state: "waiting" },
                { name: "count(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(2) = 1 + 1 = 2",
          body:
            "The two pieces `'1'` and `'17'` each lead to exactly one parse, so `count(2) = 2`: `1|7` or `17` from index 2 on.\n\nReturn 2 to `count(1)`.",
          pseudoLine: 14,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "total", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2)", args: "return 2", state: "returning" },
                { name: "count(1)", args: "waiting", state: "waiting" },
                { name: "count(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(1) recomputes count(3) and count(4)",
          body:
            "`count(1)` adds `count(2) = 2`, then calls `count(3)` and `count(4)` - both already solved, both redone. `2 + 1 + 1 = 4`.",
          pseudoLine: 13,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "count(2)", value: "2" },
                { name: "count(3)", value: "1 (redone)" },
                { name: "count(4)", value: "1 (redone)" },
                { name: "total", value: "4", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(1)", args: "return 4", state: "returning" },
                { name: "count(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(0) = 8, with repeats everywhere",
          body:
            "`count(0)` repeats the pattern: `count(1) = 4`, then `count(2)`, `count(3)`, `count(4)` are all recomputed: `4 + 2 + 1 + 1 = 8`.\n\nTally of the calls: `count(4)` ran 4 times, `count(3)` 3 times, `count(2)` twice, `count(1)` once - 11 calls for only 5 distinct suffixes.",
          pseudoLine: 13,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Exponential without memory",
            text: "Each extra digit nearly doubles the work: for n = 30 the recursion makes about 2^30 ≈ a billion calls, while there are only 31 distinct suffixes to solve.",
          },
          visual: [
            {
              kind: "hash",
              label: "calls per suffix",
              entries: [
                { key: "count(4)", value: "4 calls", state: "active" },
                { key: "count(3)", value: "3 calls", state: "active" },
                { key: "count(2)", value: "2 calls", state: "active" },
                { key: "count(1)", value: "1 call" },
                { key: "count(0)", value: "1 call" },
              ],
            },
            { kind: "answer", label: "return", value: "8", sub: "correct, but with repeated work" },
          ],
        },
      ],
    },
    {
      id: "memo-recursion",
      name: "Recursion + memo",
      tagline: "The same recursion, but every suffix is solved once and its result cached.",
      time: "O(n · log k)",
      space: "O(n)",
      pseudocode: [
        "def number_of_arrays(s, k):",
        "    memo = {}",
        "    def count(i):",
        "        if i == len(s):",
        "            return 1",
        "        if i in memo:",
        "            return memo[i]",
        "        if s[i] == \"0\":",
        "            return 0",
        "        total = 0",
        "        num = 0",
        "        for j in range(i, len(s)):",
        "            num = num * 10 + int(s[j])",
        "            if num > k:",
        "                break",
        "            total += count(j + 1)",
        "        memo[i] = total",
        "        return total",
        "    return count(0) % (10**9 + 7)",
      ],
      code: `def number_of_arrays(s, k):
    memo = {}
    def count(i):
        if i == len(s):
            return 1
        if i in memo:
            return memo[i]
        if s[i] == "0":
            return 0
        total = 0
        num = 0
        for j in range(i, len(s)):
            num = num * 10 + int(s[j])
            if num > k:
                break
            total += count(j + 1)
        memo[i] = total
        return total
    return count(0) % (10**9 + 7)`,
      steps: [
        {
          title: "Same recursion, plus a memo",
          body:
            "The repeated suffix work disappears if `count(i)` remembers its answer. `memo` maps a position `i` to the number of parses of `s[i:]`.\n\nBefore computing anything, check `memo` - after computing, store the result.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty - nothing solved yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count(0)", args: "suffix '1317'", state: "active" }],
            },
          ],
        },
        {
          title: "Dig to the base case",
          body:
            "As before: `count(0)` → `count(1)` → `count(2)` → `count(3)` → `count(4)`. Each takes the single-digit piece first.\n\n`memo` is still empty, so every call misses the cache on the way down.",
          pseudoLine: 16,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(4)", args: "i = 4", state: "active" },
                { name: "count(3)", args: "num = 7", state: "waiting" },
                { name: "count(2)", args: "num = 1", state: "waiting" },
                { name: "count(1)", args: "num = 3", state: "waiting" },
                { name: "count(0)", args: "num = 1", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "Base case returns 1",
          body:
            "`i == len(s)` → the empty suffix has one parse. Return 1 without touching `memo` - the base case is already O(1).",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(4)", args: "return 1", state: "returning" },
                { name: "count(3)", args: "waiting", state: "waiting" },
                { name: "count(2)", args: "waiting", state: "waiting" },
                { name: "count(1)", args: "waiting", state: "waiting" },
                { name: "count(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Store the first result: memo[3] = 1",
          body:
            "`count(3)` finishes with `total = 1` and writes `memo[3] = 1` before returning.\n\nFrom now on, any call to `count(3)` is a dictionary lookup.",
          pseudoLine: 17,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "memo[3]", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(3)", args: "return 1", state: "returning" },
                { name: "count(2)", args: "waiting", state: "waiting" },
                { name: "count(1)", args: "waiting", state: "waiting" },
                { name: "count(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(2): one hit, one fresh call",
          body:
            "`count(2)` tries `'1'` → `count(3)` is **in memo** → instant 1. Then `'17'` → `count(4)` is not memoized → computed once more (it is the base case).\n\nTotal 2, stored as `memo[2] = 2`.",
          pseudoLine: 17,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "memo[3]", value: "1", state: "found" },
                { key: "memo[2]", value: "2", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count(3)", value: "hit → 1", state: "found" },
                { name: "count(4)", value: "base → 1" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "count(1): both suffixes are cached",
          body:
            "`count(1)` needs `count(2)` and `count(3)` - both already in `memo` - plus `count(4)` (base case). `2 + 1 + 1 = 4`, then `memo[1] = 4`.\n\nThe recursion is now mostly dictionary lookups.",
          pseudoLine: 17,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "memo[3]", value: "1", state: "found" },
                { key: "memo[2]", value: "2", state: "found" },
                { key: "memo[1]", value: "4", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "2 + 1", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "count(0) reuses everything → 8",
          body:
            "`count(0)`: `count(1) = 4`, `count(2)` hit, `count(3)` hit, `count(4) = 1` → `4 + 2 + 1 + 1 = 8`.\n\nEach of the 5 positions was solved at most once: the same answer as the naive version, without the exponential repeats.",
          pseudoLine: 17,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why this is fast",
            text: "A position's result never changes, so caching it is safe. There are n + 1 positions and each scans at most log k digits - O(n · log k) time.",
          },
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "memo[3]", value: "1", state: "found" },
                { key: "memo[2]", value: "2", state: "found" },
                { key: "memo[1]", value: "4", state: "found" },
                { key: "memo[0]", value: "8", state: "new" },
              ],
            },
            { kind: "answer", label: "return", value: "8", sub: "each suffix solved once" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill dp left to right: every legal piece from i pushes dp[i] into dp[j + 1].",
      time: "O(n · log k)",
      space: "O(n)",
      pseudocode: [
        "def number_of_arrays(s, k):",
        "    MOD = 10**9 + 7",
        "    n = len(s)",
        "    dp = [0] * (n + 1)",
        "    dp[0] = 1",
        "    for i in range(n):",
        "        if s[i] == \"0\":",
        "            continue",
        "        num = 0",
        "        for j in range(i, n):",
        "            num = num * 10 + int(s[j])",
        "            if num > k:",
        "                break",
        "            dp[j + 1] = (dp[j + 1] + dp[i]) % MOD",
        "    return dp[n]",
      ],
      code: `def number_of_arrays(s, k):
    MOD = 10**9 + 7
    n = len(s)
    dp = [0] * (n + 1)
    dp[0] = 1
    for i in range(n):
        if s[i] == "0":
            continue
        num = 0
        for j in range(i, n):
            num = num * 10 + int(s[j])
            if num > k:
                break
            dp[j + 1] = (dp[j + 1] + dp[i]) % MOD
    return dp[n]`,
      steps: [
        {
          title: "dp[i] = ways to parse s[:i]",
          body:
            "Instead of suffix recursion, count prefixes: `dp[i]` is the number of arrays for the first `i` characters.\n\nThe empty prefix has exactly one parse, so `dp[0] = 1` seeds everything.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "3", "1", "7"],
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found" },
              caption: "dp[i] = arrays for the first i characters",
            },
          ],
        },
        {
          title: "i = 0: pieces 1, 13, 131, 1317",
          body:
            "Starting at index 0, extend `num` one digit at a time. Every value stays ≤ 2000, so each piece pushes `dp[0] = 1` into its endpoint: `dp[1], dp[2], dp[3], dp[4]` all become 1.\n\nOne prefix, four pieces - four ways to continue.",
          pseudoLine: 14,
          codeLine: 14,
          note: {
            kind: "notice",
            title: "The break",
            text: "If k were 1000, num = 1317 > k would hit break at j = 3 and dp[4] would never receive this contribution.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "3", "1", "7"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "pieces from i = 0",
              entries: [
                { key: "'1'", value: "dp[1] += 1" },
                { key: "'13'", value: "dp[2] += 1" },
                { key: "'131'", value: "dp[3] += 1" },
                { key: "'1317'", value: "dp[4] += 1", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 1, 1],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
          ],
        },
        {
          title: "i = 1: add dp[1] into dp[2..4]",
          body:
            "`s[1] = '3'` and `dp[1] = 1`. Pieces `'3'`, `'31'`, `'317'` each end at a later prefix, adding 1 to `dp[2]`, `dp[3]`, `dp[4]`.\n\nFor example `dp[2]` goes from 1 to 2: the prefix `'13'` can be parsed as `[13]` or `[1, 3]`.",
          pseudoLine: 14,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "3", "1", "7"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "dp[2] += dp[1]", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "visited", 2: "active", 3: "active", 4: "active" },
            },
          ],
        },
        {
          title: "i = 2: add dp[2] = 2 twice",
          body:
            "`s[2] = '1'`, `dp[2] = 2`. Pieces `'1'` and `'17'` add 2 to `dp[3]` and `dp[4]`: `2 + 2 = 4` at both endpoints.\n\nTwo prefixes × two piece choices = 4 parses for `'131'`.",
          pseudoLine: 14,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "3", "1", "7"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "dp[3] += dp[2]", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 4, 4],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "visited", 3: "active", 4: "active" },
            },
          ],
        },
        {
          title: "i = 3: the last digit adds 4",
          body:
            "`s[3] = '7'`, `dp[3] = 4`. The single piece `'7'` adds 4 to `dp[4]`: `4 + 4 = 8`.\n\nEvery position has pushed its count forward - all parses have been counted exactly once.",
          pseudoLine: 14,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "3", "1", "7"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "dp[4] += dp[3]", left: "4", op: "+", right: "4", result: "8" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 4, 8],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "visited", 4: "found" },
            },
          ],
        },
        {
          title: "Answer: dp[4] = 8",
          body:
            "`dp[n]` counts the parses of the whole string: 8. Every `dp` cell was filled once and each inner loop stopped after at most `log k` digits.\n\nThe zero rule is what makes `i` skips safe: a piece may never start with `'0'`, so for `s = '1000'` only `i = 0` does any work and `dp[4] = 1`. Only the last few `dp` cells are ever read, so the array could even shrink to O(log k) space.",
          pseudoLine: 15,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Same recurrence, no recursion",
            text: "dp[j + 1] += dp[i] for every valid piece s[i:j+1] is exactly the memo recurrence, evaluated in increasing i order - no call stack, no cache lookups.",
          },
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 4, 8],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
            },
            { kind: "answer", label: "return", value: "8", sub: "O(n · log k) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
